/* 
This directory contains the default SQL scripts required for interface setup.
The AlternateViews sub-directory contains alternate views that can be used instead of using the default views. 
The SQL files contained within need to be modified to work in your environment as follows:
1) References to &TMP_INDEX need to be updated to reflect the Tablespace you want the indexes stored in.
2) References to <TIPQAWEBTBL> need to be updated to reflect the owner/schema of the interface tables.
3) References to <TIPQAWEBVIEW> need to be updated to reflect the owner/schema in which you want to store the TIPQA Interface Views.

The Process Order of the SQL scripts is:
1) ORACLE_SCHEMA_SETUP.SQL
2) DeltekUser.SQL
3) oDELTEK_INDEX_v71.SQL
4) TIPQA_VIEW.SQL
5) Any Desired Alternate Views
*/
