p='src/game/rules.ts'
s=open(p).read()
a=s.index("  const [p1, p2] = state.fighters;\n  if (p1.hp <= 0 && p2.hp <= 0)")
new = open('/tmp/new_tail.txt').read()
s=s[:a]+new
s=s.replace("  roundScored: boolean;\n","  roundScored: boolean;\n  roundEndFrames: number;\n")
s=s.replace("    roundScored: false,\n","    roundScored: false,\n    roundEndFrames: 0,\n")
head = open('/tmp/new_head.txt').read()
old = "export function stepMatch(state: MatchState, p1Input: InputState, p2Input?: InputState): void {\n  if (state.winner) return;\n"
assert old in s
s=s.replace(old, head)
open(p,'w').write(s)
t='tests/phase2.test.ts'
x=open(t).read()
old2="    expect(m.wins[0]).toBe(1);\n    expect(m.round).toBe(2);\n"
assert old2 in x
x=x.replace(old2, open('/tmp/new_test1.txt').read())
x=x.rstrip()
assert x.endswith("});")
x=x[:-3].rstrip()+"\n"+open('/tmp/new_test2.txt').read()
open(t,'w').write(x)
