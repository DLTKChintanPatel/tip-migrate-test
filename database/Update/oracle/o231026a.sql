/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 10/26/2023
   versions: 10.18
   issue: 1884089
   desc: Increase NEXT_ID of Z_NEXT_ID table where TABLE_NAME = 'CA_GRP_TO_ATTACH' and FIELD_NAME = 'ATTACHMENT_GRP' to
   match with the NEXT_ID of Z_NEXT_ID table where TABLE_NAME = 'NC_GRP_TO_ATTACH' and FIELD_NAME = 'ATTACHMENT_GRP' for all BUSINESS_UNIT.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;

BEGIN
  filename := 'o231026a';
  res := update_begin_step(filename, '10.18');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
    dbms_output.put_line(concat('execute ', filename));
    -- ----------------------------------------------------------------------
    --			Put all SQL statements here
    -- ----------------------------------------------------------------------

    UPDATE Z_NEXT_ID CAZNI
    SET NEXT_ID = (
        SELECT NCZNI.NEXT_ID
        FROM Z_NEXT_ID NCZNI
        WHERE NCZNI.TABLE_NAME = 'NC_GRP_TO_ATTACH'
        AND NCZNI.FIELD_NAME = 'ATTACHMENT_GRP'
        AND NCZNI.BUSINESS_UNIT = CAZNI.BUSINESS_UNIT
    )
    WHERE CAZNI.TABLE_NAME = 'CA_GRP_TO_ATTACH'
    AND CAZNI.FIELD_NAME = 'ATTACHMENT_GRP'
    AND CAZNI.NEXT_ID < (
        SELECT NCZNI.NEXT_ID
        FROM Z_NEXT_ID NCZNI
        WHERE NCZNI.TABLE_NAME = 'NC_GRP_TO_ATTACH'
        AND NCZNI.FIELD_NAME = 'ATTACHMENT_GRP'
        AND NCZNI.BUSINESS_UNIT = CAZNI.BUSINESS_UNIT
    );

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
    commit;
    end;
  End If;	 
END;
/

Exit;