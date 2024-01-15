import * as React from 'react';

import { StyleSheet, View, Text } from 'react-native';
import RGB from 'react-native-rgb';

export default function App() {
  const [result, setResult] = React.useState<string | undefined>();

  React.useEffect(() => {
    RGB.generateKeys()
      .then((keys) => setResult(JSON.stringify(keys)))
      .catch((e) => console.log(e));
  }, []);

  return (
    <View style={styles.container}>
      <Text selectable>Result: {result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: 60,
    height: 60,
    marginVertical: 20,
  },
});
