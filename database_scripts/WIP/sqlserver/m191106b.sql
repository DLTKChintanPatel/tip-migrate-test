-- RJS Adding screen name to sn data segments 

ALTER TABLE SN_CUSTOM_DATA
ADD SCREEN_NAME nvarchar(80) NOT NULL
DEFAULT 'shopData'
WITH VALUES