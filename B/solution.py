import sys

def solve():
    line = sys.stdin.readline()
    if not line:
        return
    try:
        t = int(line.strip())
    except ValueError:
        return
    
    for _ in range(t):
        line_n = sys.stdin.readline().strip()
        if not line_n:
            break
        n = int(line_n)
        
        # 4a + 6b = n。由于4和6都是偶数，n必须是偶数且 >= 4 
        if n % 2 != 0 or n < 4:
            print("-1")
            continue
        
        # 最小数量：尽可能多用 Type B (6 units) 
        min_crafts = (n + 5) // 6
        
        # 最大数量：尽可能多用 Type A (4 units)
        max_crafts = n // 4
        
        print(f"{min_crafts} {max_crafts}")

if __name__ == "__main__":
    solve()