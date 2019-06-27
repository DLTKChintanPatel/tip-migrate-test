/*
   Added Extention table to G_AQL_SAMPLE
*/


CREATE TABLE G_AQL_SAMPLE_EXT (
    G_AQL_SAMPLE_PK numeric(10,0) NOT NULL,
    REVISED_BY nvarchar(8) NOT NULL,
    DATE_REVISED datetime NOT NULL,
    BUSINESS_UNIT nvarchar(3) NOT NULL
);