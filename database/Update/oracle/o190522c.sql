/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 05/22/2019
   versions: 7.10.9
      issue: 
       desc: Update Query Builder values
 New Fields: 	
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190522c';
  res := update_begin_step(filename, '7.10.9');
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
		Execute Immediate
		'delete from q_type_quickfield where q_type = ''AM''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''CA''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''CH''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''DM''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''GT_AT''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''GT_MS''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''GT_PR''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''IP''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''NC''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''RI''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''SI''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''SM''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''SN_TC''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''TM_CLS''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''TM_CTP''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''TM_PM''';

		Execute Immediate
		'delete from q_type_quickfield where q_type = ''TM_PTS''';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 21,   1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 22,   2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 26,   3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 27,   4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 33,   5)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 34,   6)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 23,   7)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 24,   8)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 25,   9)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 31,  10)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 46,  11)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 28,  12)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 48,  13)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''AM'', 265, 14)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 53, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 84, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 49, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 71, 4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 89, 5)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 76, 6)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 158, 7)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 156, 8)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 155, 9)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 293, 10)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 302, 11)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CA'', 299, 12)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CH'', 439, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CH'', 444, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CH'', 475, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''CH'', 479, 4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 402, 1 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 403, 2 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 426, 3 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''DM'', 424, 4 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''GT_AT'', 614, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''GT_AT'', 631, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''GT_AT'', 643, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''GT_AT'', 651, 4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''GT_MS'', 542, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''GT_PR'', 542, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''IP'', 532, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''IP'', 524, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''IP'', 537, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''IP'', 520, 4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''IP'', 541, 5)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 115, 1 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 217, 2 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 132, 3 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 147, 4 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 127, 5 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 116, 6 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 121, 7 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 120, 8 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 122, 9 )';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 135, 10)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 244, 11)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 240, 12)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 246, 13)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 263, 14)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''NC'', 262, 15)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''RI'', 385, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''RI'', 98, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''RI'', 97, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 361, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 98, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 97, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 362, 4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 92, 5)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 351, 6)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 104, 7)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 358, 8)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 359, 9)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 347, 10)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SI'', 360, 11)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 2, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 1, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 4, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 3, 4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 316, 5)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 318, 6)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 10, 7)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 340, 8)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 14, 9)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SM'', 8, 10)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SN_TC'', 697, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SN_TC'', 698, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SN_TC'', 725, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''SN_TC'', 726, 4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_CLS'', 670, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_CLS'', 671, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_CLS'', 672, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_CLS'', 677, 4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_CLS'', 678, 5)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_CTP'', 590, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_CTP'', 591, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_CTP'', 597, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_PM'', 653, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_PM'', 654, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_PM'', 658, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_PM'', 660, 4)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_PM'', 666, 5)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_PTS'', 653, 1)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_PTS'', 654, 2)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_PTS'', 696, 3)';

		Execute Immediate
		'insert into q_type_quickfield (q_type, q_field_id, q_order) values(''TM_PTS'', 691, 4)';
		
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
