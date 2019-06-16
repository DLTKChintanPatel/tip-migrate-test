-- This adds a field to hold the ncnumber of the nonconform that this item was split off from.

ALTER TABLE NONCONFORM
ADD  SPLIT_FROM_NC  NVARCHAR(10);

ALTER TABLE NONCONFORM_HIST
ADD  SPLIT_FROM_NC  NVARCHAR(10);