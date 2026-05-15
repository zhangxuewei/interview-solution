import sys

def solve():
    # 读取所有输入
    input_data = sys.stdin.read().split()
    if not input_data:
        return
    
    # 提取测试用例数量 t
    t = int(input_data[0])
    idx = 1
    
    # 循环处理每个测试用例
    for _ in range(t):
        x = int(input_data[idx])
        n = int(input_data[idx+1])
        idx += 2
        
        # 判断 n 的奇偶性并输出结果
        if n % 2 == 0:
            print(0)
        else:
            print(x)

if __name__ == '__main__':
    solve()
