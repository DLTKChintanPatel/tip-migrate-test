/* 
TIPQA DELTEK V7.1.1.42 Script
Version 16.02
Copyright (C) TIP Technologies, Inc. 1989-2022

This directory contains the default SQL scripts required for interface setup.
The Views sub-directoy contains a list of the default views.
Within the Views sub-directoy are additional view specific sub-directories that contain alternate options for the specified view.  
The SQL files contained within need to be modified to work in your environment as follows:
1) References to &TMP_INDEX need to be updated to reflect the Tablespace you want the indexes stored in.
2) References to <TIPQAWEBTBL> need to be updated to reflect the owner/schema of the interface tables.
3) References to <TIPQAWEBVIEW> need to be updated to reflect the owner/schema in which you want to store the TIPQA Interface Views.
*/
