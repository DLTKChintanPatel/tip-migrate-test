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
  filename := 'o190522d';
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
		'delete from q_type_fields where q_type = ''AM'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''CA'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''CH'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''DM'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''GT_AT'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''GT_MS'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''GT_PR'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''IP'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''NC'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''RI'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''SFE_TI'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''SFE_WO'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''SI'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''SM'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''SN_TC'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''TM_CLS'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''TM_CTP'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''TM_PM'' and q_field_id < 100000';

		Execute Immediate
		'delete from q_type_fields where q_type = ''TM_PTS'' and q_field_id < 100000';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'',  1, 42)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'',  2, 33)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'',  3, 41)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'',  4, 26)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'',  5, 22)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'',  6, 48)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'',  7, 39)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'',  8, 43)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'',  9, 23)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 10, 24)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 11, 25)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 12, 265)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 13, 91)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 14, 29)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 15, 45)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 16, 46)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 17, 31)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 18, 47)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 19, 38)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 20, 28)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 21, 266)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 22, 21)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 23, 40)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 24, 267)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 25, 27)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 26, 34)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 27, 268)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 28, 269)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 29, 273)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 30, 270)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 31, 271)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 32, 272)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''AM'', 33, 274)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 1, 275)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 2, 276)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 3, 49)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 4, 50)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 5, 51)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 6, 52)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 7, 53)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 8, 81)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 9, 86)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 10, 54)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 11, 55)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 12, 56)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 13, 277)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 14, 57)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 15, 58)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 16, 59)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 17, 60)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 18, 61)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 19, 62)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 20, 63)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 21, 64)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 22, 65)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 23, 67)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 24, 68)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 25, 69)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 26, 70)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 27, 71)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 28, 72)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 29, 73)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 30, 66)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 31, 74)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 32, 75)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 33, 76)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 34, 278)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 35, 279)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 36, 77)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 37, 78)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 38, 79)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 39, 80)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 40, 82)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 41, 280)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 42, 83)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 43, 84)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 44, 85)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 45, 281)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 46, 282)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 47, 283)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 48, 284)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 49, 285)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 50, 286)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 51, 287)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 52, 288)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 53, 289)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 54, 87)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 55, 88)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 56, 89)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 57, 90)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 58, 290)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 59, 156)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 60, 159)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 61, 158)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 62, 160)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 63, 291)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 64, 155)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 65, 292)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 66, 293)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 67, 294)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 68, 295)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 69, 296)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 70, 297)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 71, 298)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 72, 299)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 73, 300)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 74, 301)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 75, 302)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 76, 303)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 77, 304)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 78, 305)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 79, 306)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 80, 307)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 81, 308)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 82, 309)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 83, 310)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CA'', 84, 311)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 1 , 436)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 2 , 437)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 3 , 438)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 4 , 439)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 5 , 440)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 6 , 441)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 7 , 442)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 8 , 443)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 9 , 444)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 10, 445)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 11, 446)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 12, 447)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 13, 448)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 14, 449)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 15, 450)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 16, 451)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 17, 452)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 18, 453)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 19, 454)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 20, 455)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 21, 456)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 22, 457)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 23, 458)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 24, 459)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 25, 460)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 26, 461)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 27, 462)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 28, 463)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 29, 464)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 30, 465)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 31, 466)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 32, 467)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 33, 468)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 34, 469)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 35, 470)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 36, 471)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 37, 472)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 38, 473)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 39, 474)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 40, 475)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 41, 476)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 42, 477)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 43, 478)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 44, 479)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 45, 480)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 46, 481)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 47, 482)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 48, 483)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 49, 484)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 50, 485)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 51, 486)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 52, 487)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 53, 488)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 54, 489)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 55, 490)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 56, 491)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 57, 492)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 58, 493)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 59, 494)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 60, 495)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 61, 496)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 62, 497)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 63, 498)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 64, 499)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 65, 500)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 66, 501)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 67, 502)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 68, 503)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 69, 504)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 70, 505)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 71, 506)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 72, 507)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 73, 508)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 74, 509)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 75, 510)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 76, 511)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''CH'', 77, 512)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'',  1, 392)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'',  2, 393)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'',  3, 394)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'',  5, 396)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'',  6, 397)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'',  7, 398)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'',  8, 399)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'',  9, 400)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 10, 401)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 11, 402)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 12, 403)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 13, 404)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 14, 405)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 15, 406)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 16, 407)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 17, 408)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 18, 409)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 19, 410)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 20, 411)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 21, 412)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 22, 413)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 23, 414)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 24, 415)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 25, 416)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 26, 417)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 27, 418)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 28, 419)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 29, 420)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 30, 421)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 31, 422)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 32, 423)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 33, 424)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 34, 425)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 35, 426)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 36, 427)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 37, 428)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 38, 429)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 39, 430)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 40, 431)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 41, 432)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 42, 433)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 43, 434)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''DM'', 44, 435)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'',  1, 613)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'',  2, 614)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'',  3, 615)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'',  4, 616)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'',  5, 617)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'',  6, 618)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'',  7, 619)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'',  8, 563)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'',  9, 621)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 10, 622)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 11, 623)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 12, 624)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 13, 625)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 14, 626)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 15, 627)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 16, 628)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 17, 629)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 18, 630)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 19, 631)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 20, 632)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 21, 633)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 22, 634)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 23, 635)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 24, 636)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 25, 566)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 26, 638)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 27, 639)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 28, 640)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 29, 641)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 30, 642)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 31, 643)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 32, 644)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 33, 645)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 34, 646)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 35, 647)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 36, 648)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_AT'', 37, 649)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'',  1, 542)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'',  2, 543)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'',  3, 544)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'',  4, 545)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'',  5, 546)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'',  6, 547)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'',  7, 548)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'',  8, 549)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'',  9, 550)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 10, 551)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 11, 552)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 12, 553)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 13, 554)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 14, 555)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 15, 556)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 16, 557)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 17, 558)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 18, 559)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 19, 560)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 20, 561)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 21, 562)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 22, 563)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 23, 564)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 24, 565)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 25, 566)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 26, 567)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 27, 568)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 28, 569)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 29, 570)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 30, 571)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 31, 572)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 32, 573)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 33, 574)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 34, 575)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 35, 576)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 36, 577)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 37, 578)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 38, 579)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 39, 580)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 40, 581)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''GT_MS'', 41, 582)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'',  1, 583, ''GT_PROCESS_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'',  2, 542, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'',  3, 543, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'',  4, 584, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'',  5, 585, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'',  6, 586, ''GT_PROCESS_GROUP'', ''trueFalse'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'',  7, 548, ''GT_PROCESS_GROUP'', ''gtCat'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'',  8, 544, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'',  9, 570, ''GT_PROCESS_GROUP'', ''date'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 10, 565, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 11, 587, ''GT_PROCESS_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 12, 588, ''GT_PROCESS_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 13, 563, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 14, 555, ''GT_PROCESS_GROUP'', ''gtToolCrit'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 15, 556, ''GT_PROCESS_GROUP'', ''inspPriority'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 16, 575, ''GT_PROCESS_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 17, 566, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 18, 562, ''GT_PROCESS_GROUP'', ''gtToolFam'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 19, 560, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 20, 551, ''GT_PROCESS_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 21, 390, ''CRITERIA_CODE_GROUP'', ''critType'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''GT_PR'', 22, 589, ''CRITERIA_CODE_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'',  1, 436, ''IP_GROUP'', ''trueOnly'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'',  2, 513, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'',  3, 366, ''IP_GROUP'', ''tfOnly'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'',  4, 514, ''IP_GROUP'', ''date'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'',  5, 369, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'',  6, 370, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'',  7, 515, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'',  8, 371, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'',  9, 516, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 10, 373, ''IP_GROUP'', ''trueFalse'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 11, 517, ''IP_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 12, 518, ''IP_GROUP'', ''ipType'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 13, 377, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 14, 378, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 15, 379, ''IP_GROUP'', ''itemType'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 16, 519, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 17, 380, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 18, 381, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 19, 382, ''IP_GROUP'', ''tfOnly'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 20, 520, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 21, 521, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 22, 522, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 23, 523, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 24, 524, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 25, 525, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 26, 526, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 27, 527, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 28, 528, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 29, 529, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 30, 530, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 31, 531, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 32, 532, ''IP_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 33, 533, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 34, 534, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 35, 535, ''IP_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 36, 536, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 37, 537, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 38, 541, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 39, 805, ''IP_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 40, 538, ''CRITERIA_CODE_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 41, 539, ''CRITERIA_CODE_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 42, 540, ''CRITERIA_CODE_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''IP'', 43, 390, ''CRITERIA_CODE_GROUP'', ''critType'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 1, 209)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 2, 210)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 3, 133)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 4, 119)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 5, 211)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 6, 131)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 7, 130)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 8, 212)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 9, 118)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 10, 134)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 11, 125)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 12, 137)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 13, 143)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 14, 213)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 15, 117)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 16, 126)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 17, 214)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 18, 129)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 19, 139)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 20, 215)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 21, 216)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 22, 115)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 23, 132)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 24, 217)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 25, 218)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 26, 219)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 27, 220)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 28, 116)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 29, 146)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 30, 145)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 31, 221)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 32, 222)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 33, 123)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 34, 122)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 35, 223)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 36, 136)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 37, 224)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 38, 141)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 39, 225)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 40, 226)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 41, 138)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 42, 135)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 43, 140)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 44, 120)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 45, 227)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 46, 228)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 47, 124)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 48, 229)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 49, 230)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 50, 231)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 51, 128)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 52, 232)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 53, 233)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 54, 234)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 55, 235)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 56, 236)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 57, 127)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 58, 237)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 59, 142)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 60, 121)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 61, 238)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 62, 239)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 63, 240)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 64, 241)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 65, 242)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 66, 243)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 67, 244)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 68, 245)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 69, 246)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 70, 247)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 71, 248)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 72, 249)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 73, 250)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 74, 251)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 75, 252)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 76, 253)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 77, 254)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 78, 255)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 79, 150)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 80, 147)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 81, 149)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 82, 148)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 83, 256)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 84, 257)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 85, 258)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 86, 259)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 87, 260)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 88, 261)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 89, 262)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 90, 263)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''NC'', 91, 264)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  1, 363, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  2, 364, ''RI_INFO_GROUP'', ''tfOnly'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  3, 365, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  4, 104, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  5, 366, ''RI_INFO_GROUP'', ''tfOnly'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  6, 358, ''RI_INFO_GROUP'', ''date'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  7, 162, ''RI_INFO_GROUP'', ''date'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  8, 164, ''RI_INFO_GROUP'', ''date'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'',  9, 367, ''RI_INFO_GROUP'', ''date'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 10, 163, ''RI_INFO_GROUP'', ''date'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 11, 368, ''RI_INFO_GROUP'', ''date'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 12, 369, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 13, 370, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 14, 345, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 15, 371, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 16, 372, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 17, 373, ''RI_INFO_GROUP'', ''trueFalse'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 18, 374, ''RI_INFO_GROUP'', ''inspPriority'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 19, 375, ''RI_INFO_GROUP'', ''trueFalse'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 20, 376, ''RI_INFO_GROUP'', ''inspType'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 21, 377, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 22, 378, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 23, 379, ''RI_INFO_GROUP'', ''itemType'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 24, 100, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 25, 380, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 26, 381, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 27, 382, ''RI_INFO_GROUP'', ''tfOnly'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 28, 103, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 29, 102, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 30, 105, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 31, 98, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 32, 350, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 33, 93, ''RI_INFO_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 34, 92, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 35, 383, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 36, 384, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 37, 352, ''RI_INFO_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 38, 385, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 39, 96, ''RI_INFO_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 40, 353, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 41, 356, ''RI_INFO_GROUP'', ''number'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 42, 391, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 43, 357, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 44, 101, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 45, 386, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 46, 355, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 47, 354, ''RI_INFO_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 48, 387, ''RI_CRITERIA_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 49, 388, ''RI_CRITERIA_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 50, 389, ''RI_CRITERIA_GROUP'', ''text'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id, grouping_key, q_op_group_name) values(''RI'', 51, 390, ''RI_CRITERIA_GROUP'', ''critType'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 191,  10, ''SFE_TI_GROUP'', ''textfind'', null, ''SerialNumberFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 192,  20, ''SFE_TI_GROUP'', ''textfindmru'', ''partNumberMRU'', ''PartNumberFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 193,  30, ''SFE_TI_GROUP'', ''textfindmru'', ''workOrderMRU'', ''WorkOrderFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 194,  40, ''SFE_TI_GROUP'', ''text'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 195,  50, ''SFE_TI_GROUP'', ''textfindmru'', ''operationMRU'', ''OperationFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 196,  60, ''SFE_TI_GROUP'', ''number'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 197,  70, ''SFE_TI_GROUP'', ''number'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 198,  80, ''SFE_TI_GROUP'', ''textfindmru'', ''operationMRU'', ''OperationFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 199,  90, ''SFE_TI_GROUP'', ''number'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 200, 100, ''SFE_TI_GROUP'', ''number'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 201, 110, ''SFE_TI_GROUP'', ''textfindmru'', ''factoryCodeMRU'', ''FactoryCodeFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 202, 120, ''SFE_TI_GROUP'', ''textfindmru'', ''locationCodeMRU'', ''LocationCodeFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 203, 130, ''SFE_TI_GROUP'', ''textfindmru'', ''operatorMRU'', ''OperatorFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 204, 140, ''SFE_TI_GROUP'', ''date'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 205, 150, ''SFE_TI_GROUP'', ''textfindmru'', ''ncNumberMRU'', ''NcNumberFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 206, 160, ''SFE_TI_GROUP'', ''textfindmru'', ''workCenterMRU'', ''WorkCenterFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 207, 170, ''SFE_TI_GROUP'', ''text'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 188, 180, ''SFE_WO_GROUP'', ''textfindmru'', ''routeCodeMRU'', ''RouteCodeFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 189, 190, ''SFE_WO_GROUP'', ''number'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 190, 200, ''SFE_WO_GROUP'', ''SFEroutingType'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 174, 210, ''SFE_WO_GROUP'', ''SFEwoType'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_TI'', 187, 220, ''SFE_WO_GROUP'', ''textfindmru'', ''workSupervisorMRU'', ''WorkSupervisorFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 165,  10, ''SFE_WO_GROUP'', ''textfindmru'', ''workOrderMRU'', ''WorkOrderFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 166,  20, ''SFE_WO_GROUP'', ''textfindmru'', ''partNumberMRU'', ''PartNumberFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 167,  30, ''SFE_WO_GROUP'', ''text'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 168,  40, ''SFE_WO_GROUP'', ''SFEwoStatus'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 169,  50, ''SFE_WO_GROUP'', ''date'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 170,  60, ''SFE_WO_GROUP'', ''textfind'', null, ''ProjectFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 171,  70, ''SFE_WO_GROUP'', ''textfindmru'', ''contractMRU'', ''ContractFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 172,  80, ''SFE_WO_GROUP'', ''number'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 173,  90, ''SFE_WO_GROUP'', ''text'', ''plannerMRU'', NULL)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 174, 100, ''SFE_WO_GROUP'', ''SFEwoType'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 175, 110, ''SFE_WO_GROUP'', ''text'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 176, 120, ''SFE_WO_GROUP'', ''text'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 177, 130, ''SFE_WO_GROUP'', ''textfindmru'', '''', '''')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 178, 140, ''SFE_WO_GROUP'', ''textfind'', null, ''SerialNumberFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 179, 150, ''SFE_WO_GROUP'', ''text'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 180, 160, ''SFE_WO_GROUP'', ''textfindmru'', ''customerMRU'', ''CustomerFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 181, 170, ''SFE_WO_GROUP'', ''text'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 182, 180, ''SFE_WO_GROUP'', ''text'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 183, 190, ''SFE_WO_GROUP'', ''date'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 184, 200, ''SFE_WO_GROUP'', ''textfindmru'', ''productGroupMRU'', ''ProductGroupFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 185, 210, ''SFE_WO_GROUP'', ''textfindmru'', ''prodSubGroupMRU'', ''ProdSubGroupFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 186, 220, ''SFE_WO_GROUP'', ''fracasid'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 187, 230, ''SFE_WO_GROUP'', ''textfindmru'', ''workSupervisorMRU'', ''WorkSupervisorFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 188, 240, ''SFE_WO_GROUP'', ''textfindmru'', ''routeCodeMRU'', ''RouteCodeFind'')';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 189, 250, ''SFE_WO_GROUP'', ''number'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values(''SFE_WO'', 190, 260, ''SFE_WO_GROUP'', ''SFEroutingType'', null, null)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'',  1, 342)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'',  2, 104)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'',  3, 343)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'',  4, 344)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'',  5, 345)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'',  6, 346)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'',  7, 347)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'',  8, 361)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'',  9, 348)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 10, 103)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 11, 105)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 12, 98)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 13, 350)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 14, 93)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 15, 92)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 16, 113)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 17, 351)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 18, 352)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 19, 96)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 20, 353)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 21, 354)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 22, 355)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 23, 356)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 24, 357)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 25, 362)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 26, 97)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 27, 164)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 28, 162)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 29, 163)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 30, 358)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 31, 359)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SI'', 32, 360)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 1, 312)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 2, 313)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 3, 314)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 4, 315)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 5, 316)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 6, 11)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 7, 317)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 8, 318)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 9, 19)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 10, 8)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 11, 5)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 12, 319)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 13, 18)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 14, 4)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 15, 12)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 16, 6)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 17, 320)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 18, 1)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 19, 2)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 20, 7)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 21, 3)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 22, 321)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 23, 322)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 24, 13)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 25, 323)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 26, 324)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 27, 325)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 28, 326)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 29, 327)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 30, 328)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 31, 329)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 32, 330)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 33, 331)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 34, 332)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 35, 333)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 36, 334)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 37, 335)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 38, 336)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 39, 337)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 40, 338)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 41, 20)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 42, 339)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 43, 10)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 44, 340)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 45, 14)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 46, 9)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SM'', 47, 341)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'',  1, 697)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'',  2, 698)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'',  3, 699)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'',  4, 700)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'',  5, 701)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'',  6, 702)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'',  7, 703)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'',  8, 704)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'',  9, 705)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 10, 706)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 11, 707)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 12, 708)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 13, 709)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 14, 710)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 15, 711)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 16, 712)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 17, 713)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 18, 714)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 19, 715)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 20, 716)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 21, 717)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 22, 718)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 23, 719)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 24, 720)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 25, 721)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 26, 722)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 27, 723)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 28, 724)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 29, 725)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 30, 726)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 31, 727)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 32, 728)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 33, 729)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 34, 730)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 35, 731)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 36, 732)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 37, 733)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 38, 734)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 39, 735)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 40, 736)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 41, 737)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 42, 738)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 43, 739)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 44, 740)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 45, 741)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 46, 742)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 47, 743)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 48, 744)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 49, 745)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''SN_TC'', 50, 746)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'',  1, 670)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'',  2, 671)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'',  3, 672)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'',  4, 673)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'',  5, 674)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'',  6, 675)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'',  7, 676)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'',  8, 677)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'',  9, 678)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 10, 679)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 11, 680)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 12, 681)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 13, 682)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 14, 683)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 15, 684)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 16, 685)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 17, 686)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 18, 687)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 19, 688)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CLS'', 20, 689)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'',  1, 590)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'',  2, 591)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'',  3, 592)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'',  4, 593)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'',  5, 594)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'',  6, 595)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'',  7, 596)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'',  8, 597)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'',  9, 598)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 10, 599)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 11, 600)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 12, 601)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 13, 602)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 14, 603)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 15, 604)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 16, 605)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 17, 606)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 18, 607)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 19, 608)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 20, 609)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 21, 610)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 22, 611)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_CTP'', 23, 612)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'',  1, 653)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'',  2, 654)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'',  3, 655)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'',  4, 656)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'',  5, 657)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'',  6, 658)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'',  7, 659)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'',  8, 660)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'',  9, 661)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'', 10, 662)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'', 11, 663)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'', 12, 664)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'', 13, 665)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'', 14, 666)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'', 15, 667)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'', 16, 668)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PM'', 17, 669)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'',  1, 653)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'',  2, 654)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'',  3, 655)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'',  4, 656)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'',  5, 657)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'',  6, 658)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'',  7, 696)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'',  8, 690)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'',  9, 691)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'', 10, 692)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'', 11, 693)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'', 12, 694)';

		Execute Immediate
		'insert into q_type_fields (q_type, q_order, q_field_id) values(''TM_PTS'', 13, 695)';
		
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

