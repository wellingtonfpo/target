import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { styles } from './style';
import { colors } from '@/theme/colors';
import { Separator } from '../Separator';
import { Summary, SummaryProps } from '../Summary';

export type HomeHeaderProps = {
  total: string;
  input: SummaryProps;
  output: SummaryProps;
};

type props = {
  data: HomeHeaderProps;
};

export function HomeHeader({ data }: props) {
  return (
    <LinearGradient
      colors={[colors.blue[500], colors.blue[800]]}
      style={styles.container}
    >
      <View>
        <Text style={styles.label}>Total que você possui</Text>
        <Text style={styles.total}>{data.total}</Text>
      </View>

      <Separator color={colors.blue[400]} />

      <View style={styles.summary}>
        <Summary
          data={data.input}
          icon={{ name: 'arrow-up', color: colors.green[500] }}
        />

        <Summary
          data={data.output}
          icon={{ name: 'arrow-down', color: colors.red[400] }}
          isLeft={true}
        />
      </View>
    </LinearGradient>
  );
}
