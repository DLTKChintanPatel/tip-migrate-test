-- Add constraint for extension table so it lines up with its primary table.


-- clean off any extraneous entries

delete from gt_stock_room_ext
where date_revised < (select max(date_revised) 
                      from gt_stock_room_ext sr 
                      where sr.business_unit = gt_stock_room_ext.business_unit 
                      and sr.stock_room = gt_stock_room_ext.stock_room
                      group by sr.business_unit, sr.stock_room);

-- sql server
ALTER TABLE GT_STOCK_ROOM_EXT ADD CONSTRAINT PK_GT_STOCK_ROOM_EXT PRIMARY KEY (BUSINESS_UNIT, STOCK_ROOM);