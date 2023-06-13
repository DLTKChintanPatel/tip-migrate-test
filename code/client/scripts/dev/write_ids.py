import os

# keep track of which files were edited
FILE_TRACKING = True
CHANGED_FILES = []

def main() -> None:
    # file tracking
    print("File Tracking: ON" if FILE_TRACKING else "File Tracking: OFF")
    
    directory = "..\\..\\src\\sm_client\\app"
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith(".html"):
                write_ids(os.path.join(root, file))
    
    # show changed files
    if FILE_TRACKING:
        print("\nChanged Files:")
        for f in CHANGED_FILES:
            print(f)
        print(f"\nCHANGED {len(CHANGED_FILES)} FILE(S)")

def write_ids(filepath: str) -> None:
    filename = filepath[filepath.rfind("\\") + 1:][:-5]
    lines = []
    
    # read file into list of arrays
    with open(filepath, "r") as f:
        try:
            lines = [line for line in f]
        except UnicodeDecodeError:
            print(f"UnicodeDecodeError in file {filepath} near line {len(lines)}")
            lines = []
    
    # error catch for empty file or error in file
    if len(lines) == 0:
        print(f"write_ids() exited in file {filepath}")
        return
    
    # find input elements and add IDs
    ctr = 1
    for i, line in enumerate(lines):
        # check if line has input element and ID does not already exist
        if "<input" in line and "id=" not in line:
            # file tracking
            if FILE_TRACKING and filepath not in CHANGED_FILES:
                CHANGED_FILES.append(filepath)
            # insert ID right after input tag opening
            idx = line.index("<input")
            lines[i] = line[:idx + 6] + f" id='{filename}{ctr}'" + line[idx + 6:]
            # increment counter
            ctr += 1
    
    # write list of lines into file
    with open(filepath, "w") as f:
        for line in lines:
            f.write(line)
            

if __name__ == "__main__":
    main()