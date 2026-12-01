import { View, StatusBar } from 'react-native';
import { router } from 'expo-router';

import { HomeHeader } from '@/components/HomeHeader';
import { Target } from '@/components/Target';
import { List } from '@/components/List';
import { Button } from '@/components/Button';

const summary = {
  total: 'R$ 2.480,00',
  input: { label: 'Entradas', value: 'R$ 2.600,00' },
  output: { label: 'Saídas', value: 'R$ -600,00' },
};

const targets = [
  {
    id: '1',
    name: 'Apple Watch',
    percentage: '50%',
    current: 'R$ 1.400,00',
    target: 'R$ 2.800,00',
  },
  {
    id: '2',
    name: 'Cadeira Gamer',
    percentage: '75%',
    current: 'R$ 900,00',
    target: 'R$ 300,00',
  },
  {
    id: '3',
    name: 'iPhone 18 Pro Max',
    percentage: '50%',
    current: 'R$ 8.000,00',
    target: 'R$ 16.000,00',
  },
];

export default function Index() {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar barStyle='light-content' />
      <HomeHeader data={summary} />

      <List
        title='Metas'
        data={targets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Target
            data={item}
            onPress={() => router.navigate(`/in-progress/${item.id}`)}
          />
        )}
        emptyMessage='Nenhuma meta cadastrada'
        containerStyle={{ paddingHorizontal: 24 }}
      />

      <View style={{ padding: 24, paddingBottom: 32 }}>
        <Button title='Nova meta' onPress={() => router.navigate('/target')} />
      </View>
    </View>
  );
}
