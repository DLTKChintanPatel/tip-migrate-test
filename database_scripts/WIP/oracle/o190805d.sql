CREATE TABLE CH_TYPE_EXT (
	CH_TYPE_PK number(10,0) NOT NULL,
	BUSINESS_UNIT varchar2(3 char)  NOT NULL,
	TYPE_CODE varchar2(2 char)  NOT NULL,
	TYPE_REV number(10,0) NOT NULL,
	USE_EMAIL_FOR_CH varchar2(1 char)  DEFAULT 'T' NULL,
	NOTI_TEMPLT_ESCALATION varchar2(100 char)  DEFAULT 'Default CH Escalation Template' NULL,
	NOTI_TEMPLT_WARN_USER varchar2(100 char)  DEFAULT 'Default CH Escalation Template' NULL,
	NOTI_TEMPLT_REASSIGNED varchar2(100 char)  DEFAULT 'Default CH Notification Template' NULL,
	CONSTRAINT CH_TYPE_EXT_PK PRIMARY KEY (CH_TYPE_PK)
);
