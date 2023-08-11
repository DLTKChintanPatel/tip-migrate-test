import os

# keep track of which files were edited
FILE_TRACKING = True
CHANGED_FILES = []

def main() -> None:
    # file tracking
    print("File Tracking: ON" if FILE_TRACKING else "File Tracking: OFF")
    
    # recursively search directory for target files
    directory = "..\\..\\src\\sm_client\\app"
    for root, _, files in os.walk(directory):
        for file in files:
            if file.endswith(".html"):
                write_button_ids(os.path.join(root, file))
    
    # show changed files
    if FILE_TRACKING:
        print("\nChanged Files:")
        for f in CHANGED_FILES:
            print(f)
        print(f"\nCHANGED {len(CHANGED_FILES)} FILE(S)")

# write IDs for HTML elements (<input>, <select>, etc)
def write_ids(filepath: str) -> None:
    filename = filepath[filepath.rfind("\\") + 1:][:-5]
    lines = []
    
    # read file into list of arrays
    with open(filepath, "r") as f:
        try:
            lines = [line for line in f]
        except UnicodeDecodeError:
            print(f"error in file {filepath}")
            return
    
    # error catch for empty file or error in file
    if len(lines) == 0:
        print(f"write_ids() exited in file {filepath}")
        return
    
    # find elements and add IDs
    ctr = 1
    for i, line in enumerate(lines):
        # check if line has select element and ID does not already exist
        if "<select" in line and "id=" not in line:
            # file tracking
            if FILE_TRACKING and filepath not in CHANGED_FILES:
                CHANGED_FILES.append(filepath)
            # insert ID right after select tag opening
            idx = line.index("<select")
            lines[i] = line[:idx + 7] + f" id='{filename}Dropdown{ctr}'" + line[idx + 7:]
            # increment counter
            ctr += 1
    
    # write list of lines into file
    with open(filepath, "w") as f:
        for line in lines:
            f.write(line)

# write IDs for grids
def write_grid_ids(filepath: str) -> None:
    filename = filepath[filepath.rfind("\\") + 1:][:-11]
    lines = []
    
    # read file into list of arrays
    with open(filepath, "r") as f:
        lines = [line for line in f]
    # error catch for empty file or error in file
    if len(lines) == 0:
        print(f"write_ids() exited in file {filepath}")
        return
    
    # find columns and add IDs
    ctr = 1
    in_grid = False
    for i, line in enumerate(lines):
        # decide if in grid
        if ": Array<TipGridColumn>" in line:
            in_grid = True
            continue
        elif "return " in line:
            in_grid = False
            continue
        # check if in grid
        if in_grid:
            # check if line needs ID and ID does not already exist
            if line.strip() == "{" and (lines[i-1].strip() == "}," or "Array<TipGridColumn>" in lines[i-1]) and "id" not in lines[i+1]:
                # file tracking
                if FILE_TRACKING and filepath not in CHANGED_FILES:
                    CHANGED_FILES.append(filepath)
                # insert ID in line after open brace
                lines.insert(i+1, f"\t\t\t\t\"id\":\t'{filename}Grid{ctr}',\n")
                # increment counter
                ctr += 1
    
    # write list of lines into file
    with open(filepath, "w") as f:
        for line in lines:
            f.write(line)

# write IDs for checkboxes
def write_checkbox_ids(filepath: str) -> None:
    filename = filepath[filepath.rfind("\\") + 1:][:-5]
    lines = []
    
    # read file into list of arrays
    with open(filepath, "r") as f:
        try:
            lines = [line for line in f]
        except UnicodeDecodeError:
            print(f"error in file {filepath}")
            return
        
    # error catch for empty file or error in file
    if len(lines) == 0:
        print(f"write_ids() exited in file {filepath}")
        return
    
    # find checkboxes and add IDs
    ctr = 1
    for i, line in enumerate(lines):
        # check if line has checkbox element
        if "<dx-check-box" in line and "id=" not in line:
            # check if ID does not already exist
            hasID = False
            j = i
            while True:
                if "</dx-check-box>" in lines[j]:
                    break
                j += 1
            for k in range(i, j+1):
                if "id=" in lines[k]:
                    hasID = True
            if hasID:
                continue    
            # file tracking
            if FILE_TRACKING and filepath not in CHANGED_FILES:
                CHANGED_FILES.append(filepath)
            # insert ID right after checkbox tag opening
            idx = line.index("<dx-check-box")
            lines[i] = line[:idx + 13] + f" id='{filename}Checkbox{ctr}'" + line[idx + 13:]
            # increment counter
            ctr += 1
    
    # write list of lines into file
    with open(filepath, "w") as f:
        for line in lines:
            f.write(line)
            
# write IDs for html editors
def write_html_editor_ids(filepath: str) -> None:
    filename = filepath[filepath.rfind("\\") + 1:][:-5]
    lines = []
    
    # read file into list of arrays
    with open(filepath, "r") as f:
        try:
            lines = [line for line in f]
        except UnicodeDecodeError:
            print(f"error in file {filepath}")
            return
    # error catch for empty file or error in file
    if len(lines) == 0:
        print(f"write_ids() exited in file {filepath}")
        return
    
    # find checkboxes and add IDs
    ctr = 1
    for i, line in enumerate(lines):
        # check if line has checkbox element
        if "<dx-html-editor" in line and "id=" not in line:
            # check if ID does not already exist
            hasID = False
            j = i
            while True:
                if "</dx-html-editor>" in lines[j]:
                    break
                j += 1
            for k in range(i, j+1):
                if "id=" in lines[k]:
                    hasID = True
            if hasID:
                continue    
            # file tracking
            if FILE_TRACKING and filepath not in CHANGED_FILES:
                CHANGED_FILES.append(filepath)
            # insert ID right after checkbox tag opening
            idx = line.index("<dx-html-editor")
            lines[i] = line[:idx + 15] + f" id='{filename}HTMLEditor{ctr}'" + line[idx + 15:]
            # increment counter
            ctr += 1
    
    # write list of lines into file
    with open(filepath, "w") as f:
        for line in lines:
            f.write(line)

# write IDs for buttons
def write_button_ids(filepath: str) -> None:
    filename = filepath[filepath.rfind("\\") + 1:][:-5]
    lines = []
    
    # read file into list of arrays
    with open(filepath, "r") as f:
        try:
            lines = [line for line in f]
        except UnicodeDecodeError:
            print(f"error in file {filepath}")
            return
    # error catch for empty file or error in file
    if len(lines) == 0:
        print(f"write_ids() exited in file {filepath}")
        return
    
    # find checkboxes and add IDs
    ctr = 1
    for i, line in enumerate(lines):
        # check if line has checkbox element
        if "<button" in line and "id=" not in line:
            # check if ID does not already exist
            hasID = False
            j = i
            while True:
                if "</button>" in lines[j]:
                    break
                j += 1
            for k in range(i, j+1):
                if "id=" in lines[k]:
                    hasID = True
            if hasID:
                continue    
            # file tracking
            if FILE_TRACKING and filepath not in CHANGED_FILES:
                CHANGED_FILES.append(filepath)
            # insert ID right after checkbox tag opening
            idx = line.index("<button")
            lines[i] = line[:idx + 7] + f" id='{filename}Button{ctr}'" + line[idx + 7:]
            # increment counter
            ctr += 1
    
    # write list of lines into file
    with open(filepath, "w") as f:
        for line in lines:
            f.write(line)


if __name__ == "__main__":
    main()