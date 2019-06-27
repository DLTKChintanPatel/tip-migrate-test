/*
   Added Extention table to G_AQL_SAMPLE
*/


CREATE TABLE G_AQL_SAMPLE_EXT (
    G_AQL_SAMPLE_PK NUMBER(10,0) NOT NULL,
    REVISED_BY varchar2(8 char) NOT NULL,
    DATE_REVISED date NOT NULL,
    BUSINESS_UNIT varchar2(3 char) NOT NULL
);