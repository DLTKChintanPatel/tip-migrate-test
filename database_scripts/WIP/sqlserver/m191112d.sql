-- Add additional fields to the quick find for DM. WR 37764

delete from q_type_quickfield where q_type = 'DM';

--Document Number
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 402, 1 );
--DM Type
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 403, 2 );
--Title
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 426, 3 );
--DM Status
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 424, 4 );

--Author
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 394, 5 );
--Assigned TO
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 393, 6 );
--Contract
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 398, 7 );
--Checked Out By
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 396, 8 );
--DM Category Code
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 401, 9 );
--Document Revision
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 400, 10 );
--Factory Code
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 406, 11 );
--Identifier
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 408, 12 );
--Keyword
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 409, 13 );
--Location Code
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 410, 14 );
--PO Number
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 415, 15 );
--PO Line
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 414, 16 );
--Owner
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 412, 17 );
--Program Code
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 418, 18 );
--Project
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 419, 19 );
--Responsible For Approval
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 422, 20 );
--Customer
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 432, 21 );
--Part Number
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 433, 22 );
--Supplier
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 435, 23 );
--Site Code
insert into q_type_quickfield (q_type, q_field_id, q_order) values('DM', 434, 24 );
