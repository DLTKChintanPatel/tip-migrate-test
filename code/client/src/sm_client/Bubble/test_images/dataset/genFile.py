import os
arr = os.listdir()
for f in arr:
	name = f.split('.')[0]
	print(name)
	x = open(name+".gt.txt", "x")
