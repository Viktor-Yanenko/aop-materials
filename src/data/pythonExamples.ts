// Готові приклади для пісочниці (/sandbox)
export interface PythonExample {
  slug: string;
  title: string;
  code: string;
  input?: string; // вхідні дані для input(), кожен рядок окремо
}

export const pythonExamples: PythonExample[] = [
  {
    slug: "hello",
    title: "Привіт, світ",
    code: `print("Привіт, світ!")
print("2 + 2 =", 2 + 2)
`,
  },
  {
    slug: "input",
    title: "Введення даних",
    code: `name = input("Як тебе звати? ")
age = int(input("Скільки тобі років? "))
print(f"Привіт, {name}! Через 5 років тобі буде {age + 5}.")
`,
    input: `Олена
18`,
  },
  {
    slug: "loop",
    title: "Цикл for",
    code: `n = int(input("Введіть n: "))
for i in range(1, n + 1):
    print(i, "в квадраті =", i ** 2)
`,
    input: "5",
  },
  {
    slug: "function",
    title: "Функція",
    code: `def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

for n in range(6):
    print(f"{n}! = {factorial(n)}")
`,
  },
  {
    slug: "error",
    title: "Помилка",
    code: `numbers = [3, 1, 4]
print(numbers[0])
print(numbers[5])  # такого індексу немає
`,
  },
];