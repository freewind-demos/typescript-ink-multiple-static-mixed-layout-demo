import { Box, Static, Text, render } from "ink";
import { type FC } from "react";

const staticAItems = ["Static-A #1", "Static-A #2"];
const staticBItems = ["Static-B #1", "Static-B #2"];

// 布局：普通 Box → Static → 普通 Box → Static → 普通 Box
const App: FC = () => (
  <>
    <Box borderStyle="round" borderColor="cyan" paddingX={1} marginBottom={1}>
      <Text bold color="cyan">
        ① 普通 Box（顶栏）
      </Text>
    </Box>

    <Static items={staticAItems}>
      {(label, index) => (
        <Box key={index} marginLeft={1}>
          <Text color="green">[Static-A] {label}</Text>
        </Box>
      )}
    </Static>

    <Box borderStyle="single" borderColor="yellow" paddingX={1} marginY={1}>
      <Text color="yellow">③ 普通 Box（中间）</Text>
    </Box>

    <Static items={staticBItems}>
      {(label, index) => (
        <Box key={index} marginLeft={1}>
          <Text color="magenta">[Static-B] {label}</Text>
        </Box>
      )}
    </Static>

    <Box borderStyle="round" borderColor="blue" paddingX={1} marginTop={1}>
      <Text color="blue">⑤ 普通 Box（底栏）</Text>
    </Box>
  </>
);

render(<App />);
