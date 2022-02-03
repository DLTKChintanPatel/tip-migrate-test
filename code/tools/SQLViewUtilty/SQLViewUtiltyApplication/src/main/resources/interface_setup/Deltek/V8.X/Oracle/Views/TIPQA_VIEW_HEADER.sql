prompt
prompt *****************************************************************************
prompt *                                                                           *
prompt * A value for the prompted values must be provided for the scripts to work! *
prompt *                                                                           *
prompt *****************************************************************************
prompt

accept spool_file  prompt 'Enter the Name and Directory Path of spool file to use: '
spool &spool_file
set echo on
set verify off