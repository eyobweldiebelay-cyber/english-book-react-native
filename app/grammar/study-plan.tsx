
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock3,
  BookOpen,
  Target,
  Trophy,
  ChevronRight,
  Flame,
} from 'lucide-react-native';
import { safeGoBack } from '../../src/utils/navigation';

const studyDays = [
  {
    day: 1,
    title: 'Parts of Speech',
    subtitle: 'Understand the basics',
    duration: '30 min',
    tasks: [
      'Learn nouns and pronouns',
      'Study verbs and adjectives',
      'Practice parts of speech',
    ],
  },
  {
    day: 2,
    title: 'Present Tenses',
    subtitle: 'Learn how to talk about now',
    duration: '35 min',
    tasks: [
      'Study simple present tense',
      'Learn present continuous tense',
      'Complete tense exercises',
    ],
  },
  {
    day: 3,
    title: 'Past Tenses',
    subtitle: 'Talk about past events',
    duration: '30 min',
    tasks: [
      'Study simple past tense',
      'Learn past continuous tense',
      'Practice past tense questions',
    ],
  },
  {
    day: 4,
    title: 'Future Tenses',
    subtitle: 'Talk about future plans',
    duration: '30 min',
    tasks: [
      'Learn will and going to',
      'Study future continuous tense',
      'Complete future tense exercises',
    ],
  },
  {
    day: 5,
    title: 'Articles and Prepositions',
    subtitle: 'Improve sentence accuracy',
    duration: '40 min',
    tasks: [
      'Study a, an and the',
      'Learn common prepositions',
      'Practice sentence completion',
    ],
  },
  {
    day: 6,
    title: 'Sentence Structure',
    subtitle: 'Build correct sentences',
    duration: '35 min',
    tasks: [
      'Learn subject and predicate',
      'Study sentence types',
      'Practice sentence construction',
    ],
  },
  {
    day: 7,
    title: 'Weekly Review',
    subtitle: 'Test what you have learned',
    duration: '45 min',
    tasks: [
      'Review the previous lessons',
      'Complete grammar exercises',
      'Take a weekly grammar test',
    ],
  },
];

export default function StudyPlanScreen() {
  const [selectedDay, setSelectedDay] = useState(1);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);

  const currentDay = studyDays.find(
    (item) => item.day === selectedDay
  )!;

  const totalTasks = studyDays.reduce(
    (total, day) => total + day.tasks.length,
    0
  );

  const completedCount = completedTasks.length;
  const progress = Math.round(
    (completedCount / totalTasks) * 100
  );

  const currentCompleted = currentDay.tasks.filter((task) =>
    completedTasks.includes(`${currentDay.day}-${task}`)
  ).length;

  const toggleTask = (task: string) => {
    const taskId = `${currentDay.day}-${task}`;

    setCompletedTasks((previous) =>
      previous.includes(taskId)
        ? previous.filter((item) => item !== taskId)
        : [...previous, taskId]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => safeGoBack()}
          >
            <ArrowLeft color="#FFFFFF" size={23} />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Study Plan</Text>
            <Text style={styles.headerSubtitle}>
              Build your grammar skills every day
            </Text>
          </View>

          <CalendarDays color="#FFFFFF" size={25} />
        </View>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressTop}>
            <View>
              <Text style={styles.progressLabel}>
                Your weekly progress
              </Text>
              <Text style={styles.progressNumber}>
                {progress}% completed
              </Text>
            </View>

            <View style={styles.targetIcon}>
              <Target size={27} color="#2563EB" />
            </View>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress}%` },
              ]}
            />
          </View>

          <View style={styles.progressBottom}>
            <Text style={styles.progressSmall}>
              {completedCount} of {totalTasks} tasks completed
            </Text>
            <Text style={styles.progressSmall}>
              7 days
            </Text>
          </View>
        </View>

        {/* Weekly Summary */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: '#EDE9FE' }]}>
              <Flame size={21} color="#7C3AED" />
            </View>
            <Text style={styles.summaryNumber}>
              {completedCount}
            </Text>
            <Text style={styles.summaryLabel}>Tasks done</Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: '#DCFCE7' }]}>
              <Trophy size={21} color="#16A34A" />
            </View>
            <Text style={styles.summaryNumber}>
              {studyDays.filter((day) =>
                day.tasks.every((task) =>
                  completedTasks.includes(`${day.day}-${task}`)
                )
              ).length}
            </Text>
            <Text style={styles.summaryLabel}>Days finished</Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: '#DBEAFE' }]}>
              <Clock3 size={21} color="#2563EB" />
            </View>
            <Text style={styles.summaryNumber}>7</Text>
            <Text style={styles.summaryLabel}>Study days</Text>
          </View>
        </View>

        {/* Choose Day */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Weekly Schedule</Text>
            <Text style={styles.sectionSubtitle}>
              Select a day to see your tasks
            </Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daysContainer}
        >
          {studyDays.map((day) => {
            const isSelected = selectedDay === day.day;
            const isComplete = day.tasks.every((task) =>
              completedTasks.includes(`${day.day}-${task}`)
            );

            return (
              <Pressable
                key={day.day}
                onPress={() => setSelectedDay(day.day)}
                style={[
                  styles.dayButton,
                  isSelected && styles.selectedDayButton,
                ]}
              >
                {isComplete && (
                  <CheckCircle2
                    size={14}
                    color={isSelected ? '#FFFFFF' : '#16A34A'}
                  />
                )}
                <Text
                  style={[
                    styles.dayText,
                    isSelected && styles.selectedDayText,
                  ]}
                >
                  Day {day.day}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Selected Day Details */}
        <View style={styles.dayCard}>
          <View style={styles.dayCardTop}>
            <View style={styles.dayIcon}>
              <BookOpen size={25} color="#2563EB" />
            </View>

            <View style={styles.dayInfo}>
              <Text style={styles.dayHeading}>
                Day {currentDay.day}: {currentDay.title}
              </Text>
              <Text style={styles.dayDescription}>
                {currentDay.subtitle}
              </Text>
            </View>
          </View>

          <View style={styles.durationRow}>
            <Clock3 size={16} color="#64748B" />
            <Text style={styles.durationText}>
              Estimated time: {currentDay.duration}
            </Text>
          </View>

          <View style={styles.taskProgress}>
            <Text style={styles.taskProgressText}>
              Daily progress
            </Text>
            <Text style={styles.taskProgressText}>
              {currentCompleted}/{currentDay.tasks.length}
            </Text>
          </View>

          <View style={styles.smallProgressBackground}>
            <View
              style={[
                styles.smallProgressFill,
                {
                  width: `${
                    (currentCompleted / currentDay.tasks.length) * 100
                  }%`,
                },
              ]}
            />
          </View>

          <Text style={styles.tasksTitle}>Today's Tasks</Text>

          {currentDay.tasks.map((task, index) => {
            const taskId = `${currentDay.day}-${task}`;
            const completed = completedTasks.includes(taskId);

            return (
              <Pressable
                key={taskId}
                style={[
                  styles.taskItem,
                  completed && styles.completedTask,
                ]}
                onPress={() => toggleTask(task)}
              >
                {completed ? (
                  <CheckCircle2 size={23} color="#16A34A" />
                ) : (
                  <Circle size={23} color="#94A3B8" />
                )}

                <View style={styles.taskTextContainer}>
                  <Text
                    style={[
                      styles.taskText,
                      completed && styles.completedTaskText,
                    ]}
                  >
                    {task}
                  </Text>
                  <Text style={styles.taskNumber}>
                    Task {index + 1}
                  </Text>
                </View>

                <ChevronRight
                  size={19}
                  color={completed ? '#16A34A' : '#94A3B8'}
                />
              </Pressable>
            );
          })}

          {currentCompleted === currentDay.tasks.length && (
            <View style={styles.successMessage}>
              <Trophy size={22} color="#16A34A" />
              <Text style={styles.successText}>
                Excellent! You completed this day.
              </Text>
            </View>
          )}
        </View>

        {/* Footer */}
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>💡 Study Tip</Text>
          <Text style={styles.tipText}>
            Study a little every day. Consistency is the key
            to improving your English grammar.
          </Text>
        </View>

        <View style={{ height: 35 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#172554',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#CBD5E1',
    marginTop: 4,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginTop: 20,
    padding: 19,
    borderRadius: 20,
    elevation: 3,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  progressNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#172554',
    marginTop: 6,
  },
  targetIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBackground: {
    height: 9,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    marginTop: 20,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 10,
  },
  progressBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  progressSmall: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
  },
  summaryRow: {
    flexDirection: 'row',
    marginHorizontal: 18,
    marginTop: 15,
    gap: 10,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
  },
  summaryIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryNumber: {
    fontSize: 21,
    fontWeight: '800',
    color: '#172554',
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 3,
    textAlign: 'center',
  },
  sectionHeader: {
    marginHorizontal: 20,
    marginTop: 25,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#172554',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  daysContainer: {
    paddingHorizontal: 18,
    paddingVertical: 15,
    gap: 9,
  },
  dayButton: {
    minWidth: 72,
    height: 42,
    paddingHorizontal: 12,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  selectedDayButton: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  dayText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  selectedDayText: {
    color: '#FFFFFF',
  },
  dayCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    borderRadius: 20,
    padding: 18,
    elevation: 2,
  },
  dayCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dayIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayInfo: {
    flex: 1,
    marginLeft: 12,
  },
  dayHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172554',
  },
  dayDescription: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  durationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    gap: 7,
  },
  durationText: {
    color: '#64748B',
    fontSize: 12,
  },
  taskProgress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  taskProgressText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '700',
  },
  smallProgressBackground: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    marginTop: 9,
    overflow: 'hidden',
  },
  smallProgressFill: {
    height: '100%',
    backgroundColor: '#16A34A',
    borderRadius: 10,
  },
  tasksTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172554',
    marginTop: 23,
    marginBottom: 10,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderRadius: 14,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 9,
    gap: 11,
  },
  completedTask: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  taskTextContainer: {
    flex: 1,
  },
  taskText: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '700',
  },
  completedTaskText: {
    color: '#16A34A',
    textDecorationLine: 'line-through',
  },
  taskNumber: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 4,
  },
  successMessage: {
    backgroundColor: '#F0FDF4',
    borderRadius: 13,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 8,
  },
  successText: {
    color: '#15803D',
    fontSize: 12,
    fontWeight: '700',
    flex: 1,
  },
  tipCard: {
    marginHorizontal: 18,
    marginTop: 16,
    padding: 17,
    backgroundColor: '#EFF6FF',
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1D4ED8',
  },
  tipText: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 19,
    marginTop: 7,
  },
});
