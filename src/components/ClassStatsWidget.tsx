import React, { Component } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

interface ClassStatsProps {
  totalWealth: number;
  activeGoals: number;
  theme: {
    primary: string;
    secondary: string;
    border: string;
    backgroundSelected: string;
    textSecondary: string;
    primaryDark: string;
  };
}

interface ClassStatsState {
  showDetails: boolean;
  averageGoalCost: number;
}

export class ClassStatsWidget extends Component<ClassStatsProps, ClassStatsState> {
  constructor(props: ClassStatsProps) {
    super(props);
    this.state = {
      showDetails: false,
      averageGoalCost: 0,
    };
  }

  // Lifecycle Method - Demonstrates mounting logic
  componentDidMount() {
    this.calculateAverageGoalCost();
  }

  // Lifecycle Method - Re-calculates statistics if parent props update
  componentDidUpdate(prevProps: ClassStatsProps) {
    if (
      prevProps.totalWealth !== this.props.totalWealth ||
      prevProps.activeGoals !== this.props.activeGoals
    ) {
      this.calculateAverageGoalCost();
    }
  }

  calculateAverageGoalCost = () => {
    const { totalWealth, activeGoals } = this.props;
    if (activeGoals > 0) {
      this.setState({ averageGoalCost: Math.round(totalWealth / activeGoals) });
    } else {
      this.setState({ averageGoalCost: 0 });
    }
  };

  toggleDetails = () => {
    this.setState((prevState) => ({ showDetails: !prevState.showDetails }));
  };

  render() {
    const { totalWealth, activeGoals, theme } = this.props;
    const { showDetails, averageGoalCost } = this.state;

    return (
      <ThemedView type="backgroundElement" style={styles.cardContainer}>
        <View style={styles.cardHeader}>
          <View>
            <ThemedText style={styles.cardTitle}>Class Component Stats</ThemedText>
            <ThemedText style={styles.cardSub} themeColor="textSecondary">
              Active ledger calculations & averages
            </ThemedText>
          </View>
          <Pressable
            onPress={this.toggleDetails}
            style={[styles.toggleBtn, { backgroundColor: theme.backgroundSelected }]}
          >
            <ThemedText style={styles.toggleBtnText} themeColor="secondary">
              {showDetails ? 'Hide details' : 'Show statistics'}
            </ThemedText>
          </Pressable>
        </View>

        <View style={[styles.statsRow, { borderTopColor: theme.border }]}>
          <View style={styles.statCol}>
            <ThemedText style={styles.statVal} themeColor="primaryDark">
              PKR {totalWealth.toLocaleString('en-PK')}
            </ThemedText>
            <ThemedText style={styles.statLabel} themeColor="textSecondary">
              Total Managed
            </ThemedText>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.statCol}>
            <ThemedText style={styles.statVal} themeColor="secondary">
              {activeGoals} Goals
            </ThemedText>
            <ThemedText style={styles.statLabel} themeColor="textSecondary">
              Active Allocations
            </ThemedText>
          </View>
        </View>

        {showDetails && (
          <View style={[styles.detailsBox, { backgroundColor: theme.backgroundSelected }]}>
            <View style={styles.detailItem}>
              <ThemedText style={styles.detailLabel} themeColor="textSecondary">
                Calculated Average Goal Value:
              </ThemedText>
              <ThemedText style={styles.detailValue} themeColor="primaryDark">
                PKR {averageGoalCost.toLocaleString('en-PK')}
              </ThemedText>
            </View>

            <View style={styles.detailItem}>
              <ThemedText style={styles.detailLabel} themeColor="textSecondary">
                Ledger Security Status:
              </ThemedText>
              <ThemedText style={styles.detailValue} themeColor="secondary">
                Encrypted & Locked
              </ThemedText>
            </View>
          </View>
        )}
      </ThemedView>
    );
  }
}

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 24,
    padding: Spacing.four,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 3,
    marginBottom: Spacing.four,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1A3E36',
  },
  cardSub: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: Spacing.half,
  },
  toggleBtn: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: 10,
  },
  toggleBtnText: {
    fontSize: 11,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: Spacing.three,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: Spacing.half,
  },
  divider: {
    width: 1,
    height: 32,
  },
  detailsBox: {
    borderRadius: 14,
    padding: Spacing.three,
    marginTop: Spacing.three,
    gap: Spacing.two,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 11,
    fontWeight: '700',
  },
});
