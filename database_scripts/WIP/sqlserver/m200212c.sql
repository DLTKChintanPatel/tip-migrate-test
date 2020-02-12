-- first drop the default constraints from the table which is preventing the alter
declare @Command  nvarchar(1000)

select @Command = 'ALTER TABLE STG_COMM_CODE DROP CONSTRAINT ' + d.name 
 from sys.tables t
  join sys.default_constraints d on d.parent_object_id = t.object_id
  join sys.columns c on c.object_id = t.object_id and c.column_id = d.parent_column_id
 where t.name = 'STG_COMM_CODE'
  and c.name = 'HOST_LAST_IMPORT_DATE'

-- print @Command

execute (@Command)

-- alter the table
ALTER table STG_COMM_CODE alter column HOST_LAST_IMPORT_DATE datetime not null

-- add the default constraints
Alter table STG_COMM_CODE add default getDate() for HOST_LAST_IMPORT_DATE
Alter table STG_COMM_CODE add default 'A' for TRANS_TYPE
Alter table STG_COMM_CODE add default 'A' for R_STATUS