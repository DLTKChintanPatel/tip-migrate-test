import glob

for f in glob.glob("*.txt"):
	print(f)
	with open(f, "r") as input:
		next = input.read().replace(":", "À")
	with open(f, "w") as output:
		output.write(next)
