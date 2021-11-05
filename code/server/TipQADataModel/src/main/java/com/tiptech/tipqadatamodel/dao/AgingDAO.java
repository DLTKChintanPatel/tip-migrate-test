// LINT_TAG 8B7A0F5C532EC2939E459807470A2CF8829C5DC1C0D13B83BAB1F63E399E93AF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import java.util.Date;
import java.util.Objects;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */
@Repository( value = "AgingDAO" )
@Transactional
public class AgingDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger( AgingDAO.class );

    public Date getPreviousActionDate ( String module, long sequenceNumber, String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        return getPreviousActionDate(session, module, sequenceNumber, businessUnit);
    }
    
    public Date getPreviousActionDate (Session session, String module, long sequenceNumber, String businessUnit ) {
        String agingTableName = module + "_AGING";
        String agingSeqFieldName = module + "SN";

        StringBuilder sql = new StringBuilder( 512 );
        sql.append( "select max(ACTION_DATE) from " )
                .append( agingTableName )
                .append( " where (" )
                .append( agingSeqFieldName )
                .append( " = " )
                .append( Long.toString( sequenceNumber ) )
                .append( ") and " );
        if ( ConnectionStats.USED_DATABASE.equals( ConnectionStats.SUPPORTED_DATABASES.ORACLE ) ) {
            sql.append( "BUSINESS_UNIT = :BUSINESS_UNIT order by ACTION_DATE DESC" );
        } else {
            sql.append( "BUSINESS_UNIT = :BUSINESS_UNIT" );
        }
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameter( "BUSINESS_UNIT", businessUnit );

        Object result = query.uniqueResult();

        if ( Objects.isNull( result ) ) {
            return null;
        }

        return (Date) result;
    }
    
    public void saveAgingInfo ( String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp,
            String deptResp, String revision, String actionBy, String businessUnit,
            Date actionDate, Date prevActionDate, long mtsn, long delayMinutes, Long attachmentGrp ) throws Exception {
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
        
            saveAgingInfo( module, sequenceNumber, beforeStatus, afterStatus, whoResp, 
                deptResp, revision, actionBy, businessUnit,
                actionDate, prevActionDate, mtsn, delayMinutes, attachmentGrp, session );
            
            tx.commit();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        
    }

    public void saveAgingInfo ( String module, long sequenceNumber, String beforeStatus, String afterStatus, String whoResp,
            String deptResp, String revision, String actionBy, String businessUnit,
            Date actionDate, Date prevActionDate, long mtsn, long delayMinutes, Long attachmentGrp, Session session ) throws Exception {

        String agingTableName = module + "_AGING";
        String agingSeqFieldName = module + "SN";
        String revisionFieldName = "REVISION";

        if ( "DM".equalsIgnoreCase( module ) ) {
            revisionFieldName = "DOC_REV";
        }

        StringBuilder sql = new StringBuilder( 512 );

        sql.setLength( 0 );
        sql.append( "insert into " )
                .append( agingTableName )
                .append( " (" )
                .append( agingSeqFieldName )
                .append( ", " )
                .append( revisionFieldName )
                .append( ", ACTION_DATE, BEFORE_STAT, AFTER_STAT, AFTER_RESP, AFTER_DEPT, ACTION_BY, " );
        if(prevActionDate != null) {
            sql.append( " PREV_ACTION_DATE, " );
        }
        sql.append( " DELAY_MIN, AGING_MTSN, BUSINESS_UNIT, ATTACHMENT_GRP) " )
                .append( " VALUES (:SN, :REV, " )
                .append( " :ACTION_DATE ,:BEFORE_STAT, :AFTER_STAT, :AFTER_RESP, :AFTER_DEPT, :ACTION_BY, " );
        if(prevActionDate != null) {
            sql.append( " :PREV_ACTION_DATE, " );
        }
        sql.append( " :DELAY_MIN, :AGING_MTSN, :BUSINESS_UNIT, :ATTACHMENT_GRP)" );

        logger.debug( "saveAgingInfo: " + sql.toString() );
        
        NativeQuery query = session.createNativeQuery( sql.toString() );

        query.setParameter( "SN", sequenceNumber );
        query.setParameter( "REV", revision );
        query.setParameter( "ACTION_DATE", actionDate );
        query.setParameter( "BEFORE_STAT", beforeStatus );
        query.setParameter( "AFTER_STAT", afterStatus );
        query.setParameter( "AFTER_RESP", whoResp );
        query.setParameter( "AFTER_DEPT", deptResp );
        query.setParameter( "ACTION_BY", actionBy );
        if(prevActionDate != null) {
            query.setParameter("PREV_ACTION_DATE", prevActionDate);
        }
        query.setParameter( "DELAY_MIN", delayMinutes );
        query.setParameter( "AGING_MTSN", mtsn );
        query.setParameter( "BUSINESS_UNIT", businessUnit );
        query.setParameter("ATTACHMENT_GRP", attachmentGrp,  StandardBasicTypes.LONG);

        query.executeUpdate();
    }

    public long getAgingDelayMinutes ( Date actionDate, Date prevActionDate, String businessUnit ) {
        String sql = getAgingCalcSql();

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery( sql );

        //query.setParameter("ACTION_DATE", actionDate);
        query.setParameter( "ACTION_DATE", actionDate );
        query.setParameter( "PREV_ACTION_DATE", prevActionDate );
        query.setParameter( "BUSINESS_UNIT", businessUnit );

        Number result = (Number) query.uniqueResult();

        return result.longValue();  //If result is null, then convert to zero?
    }

    //TODO lgh - 2/15/2016: This SQL is Oracle specific. Needs to be rewritten in HQL, or some other DB neutral way. 
    private String getAgingCalcSql () {
        StringBuilder sql = new StringBuilder( 2048 );

        if ( ConnectionStats.USED_DATABASE.equals( ConnectionStats.SUPPORTED_DATABASES.ORACLE ) ) {
            sql.append( "with AGING as (select :PREV_ACTION_DATE as PREV_ACTION_DATE, :ACTION_DATE as ACTION_DATE from dual), " )
                    .append( " AGE_HOURS as ( " );

            for ( int i = 0; i < 24; i++ ) {
                sql.append( " select BUSINESS_UNIT, DOW, " )
                        .append( Integer.toString( i ) )
                        .append( " as HOUR, " )
                        .append( " (case H" ).append( Integer.toString( i + 1 ) ).append( " when 'T' then 1 else 0 end) as VALUE " )
                        .append( " from G_AGE_HOURS " );

                if ( i < 23 ) {
                    sql.append( " union all " );
                }
            }
            sql.append( ") " )
                    .append( " select sum(MINUTES) as DELAY_MIN from ( " )
                    .append( " select COALESCE(60 * SUM(HRS), 0) as MINUTES from ( " )
                    .append( " select gwd.CALENDAR_DATE, gah.HRS " )
                    .append( " from G_WORK_DAYS gwd " )
                    .append( " join G_AGE_HOURS gah on to_char(gwd.CALENDAR_DATE, 'D') = gah.DOW and gwd.BUSINESS_UNIT = gah.BUSINESS_UNIT " )
                    .append( " where gwd.BUSINESS_UNIT = :BUSINESS_UNIT " )
                    .append( " and WORK_DAY = 'T' and (CALENDAR_DATE > (select PREV_ACTION_DATE from AGING) " )
                    .append( " and CALENDAR_DATE < (select ACTION_DATE from AGING))) " )
                    .append( " union all " )
                    .append( " select COALESCE(60 * SUM(VALUE), 0) as MINUTES " )
                    .append( " from AGE_HOURS " )
                    .append( " where BUSINESS_UNIT = :BUSINESS_UNIT " )
                    .append( " and DOW = (select to_char(PREV_ACTION_DATE, 'D') from AGING) " )
                    .append( " and (HOUR >= (select to_char(PREV_ACTION_DATE, 'HH24') from AGING) and HOUR < 23) " )
                    .append( " and ((select to_char(PREV_ACTION_DATE) from AGING) <> (select to_char(ACTION_DATE) from AGING)) " )
                    .append( " union all " )
                    .append( " select COALESCE(60 * SUM(VALUE), 0) as MINUTES " )
                    .append( " from AGE_HOURS " )
                    .append( " where BUSINESS_UNIT = :BUSINESS_UNIT " )
                    .append( " and DOW = (select to_char(ACTION_DATE, 'D') from AGING) " )
                    .append( " and (HOUR >= 0 and HOUR < (select to_char(ACTION_DATE, 'HH24') from AGING)) " )
                    .append( " and ((select to_char(PREV_ACTION_DATE) from AGING) <> (select to_char(ACTION_DATE) from AGING)) " )
                    .append( " union all " )
                    .append( " select to_number(to_char(ACTION_DATE, 'MI')) as MINUTES from AGING " )
                    .append( " where (select to_char(ACTION_DATE, 'HH24') from AGING) <> (select to_char(PREV_ACTION_DATE, 'HH24') from AGING) " )
                    .append( " union all " )
                    .append( " select COALESCE(60 - (to_char(PREV_ACTION_DATE, 'MI')), 0) as MINUTES from AGING " )
                    .append( " where (select to_char(ACTION_DATE, 'HH24') from AGING) <> (select to_char(PREV_ACTION_DATE, 'HH24') from AGING) " )
                    .append( " union all " )
                    .append( " select round(to_number(ACTION_DATE - PREV_ACTION_DATE) * 1440) as MINUTES from AGING " )
                    .append( " where ((select to_char(PREV_ACTION_DATE) from AGING) = (select to_char(ACTION_DATE) from AGING)) " )
                    .append( " and (select to_char(ACTION_DATE, 'HH24') from AGING) = (select to_char(PREV_ACTION_DATE, 'HH24') from AGING))" );

        } else {
            sql.append( "with AGING as (select :PREV_ACTION_DATE as PREV_ACTION_DATE, :ACTION_DATE as ACTION_DATE),  \n" );
            sql.append( " AGE_HOURS as ( " );
            for ( int i = 0; i < 24; i++ ) {
                sql.append( " select BUSINESS_UNIT, DOW, " )
                        .append( Integer.toString( i ) )
                        .append( " as HOUR, " )
                        .append( " (case H" ).append( Integer.toString( i + 1 ) ).append( " when 'T' then 1 else 0 end) as VALUE " )
                        .append( " from G_AGE_HOURS " );

                if ( i < 23 ) {
                    sql.append( " union all " );
                }
            }
            sql.append( ") " );
            sql.append( "	select sum(BB.MINUTES) as DELAY_MIN from (  \n"
                    + "	select COALESCE(60 * SUM(AGHOURS.HRS), 0) as MINUTES from (  \n"
                    + "	select gwd.CALENDAR_DATE, gah.HRS  \n"
                    + "		from G_WORK_DAYS gwd  \n"
                    + "		join G_AGE_HOURS gah on DATEPART(DW, gwd.CALENDAR_DATE) = gah.DOW and gwd.BUSINESS_UNIT = gah.BUSINESS_UNIT \n"
                    + "			where gwd.BUSINESS_UNIT = :BUSINESS_UNIT  \n"
                    + "			and WORK_DAY = 'T' and (CALENDAR_DATE > (select PREV_ACTION_DATE from AGING))  \n"
                    + "			and CALENDAR_DATE < (select ACTION_DATE from AGING)) as AGHOURS \n"
                    + "			union all  \n"
                    + "			select COALESCE(60 * SUM(VALUE), 0) as MINUTES  \n"
                    + "			from AGE_HOURS  \n"
                    + "			where BUSINESS_UNIT = :BUSINESS_UNIT  \n"
                    + "			and DOW = (select DATEPART(DW, PREV_ACTION_DATE) from AGING)  \n"
                    + "			and (HOUR >= (select DATEPART(HH, PREV_ACTION_DATE) from AGING) and HOUR < 23)  \n"
                    + "			and ((select CONVERT(VARCHAR, PREV_ACTION_DATE) from AGING) <> (select CONVERT(VARCHAR, ACTION_DATE) from AGING))  \n"
                    + "			union all  \n"
                    + "			select COALESCE(60 * SUM(VALUE), 0) as MINUTES  \n"
                    + "			from AGE_HOURS  \n"
                    + "			where BUSINESS_UNIT = :BUSINESS_UNIT  \n"
                    + "			and DOW = (select DATEPART(DW, ACTION_DATE) from AGING)  \n"
                    + "			and (HOUR >= 0 and HOUR < (select DATEPART(HH, ACTION_DATE) from AGING))  \n"
                    + "			and ((select CONVERT(VARCHAR, PREV_ACTION_DATE) from AGING) <> (select CONVERT(VARCHAR, ACTION_DATE) from AGING))  \n"
                    + "			union all  \n"
                    + "			select DATEPART(MI, ACTION_DATE) as MINUTES from AGING  \n"
                    + "			where (select CONVERT(VARCHAR, ACTION_DATE) from AGING) <> (select CONVERT(VARCHAR, PREV_ACTION_DATE) from AGING)  \n"
                    + "			union all  \n"
                    + "			select COALESCE(60 - (DATEPART(MI, PREV_ACTION_DATE)), 0) as MINUTES from AGING  \n"
                    + "			where (select CONVERT(VARCHAR, ACTION_DATE) from AGING) <> (select CONVERT(VARCHAR, PREV_ACTION_DATE) from AGING)  \n"
                    + "			union all\n"
                    + "			select round(CAST(CAST((CAST(ACTION_DATE AS datetime) - CAST(PREV_ACTION_DATE AS datetime)) as float) as int) * 1440 , 0) as MINUTES from AGING   \n"
                    + "			where ((select CONVERT(VARCHAR, PREV_ACTION_DATE) from AGING) = (select CONVERT(VARCHAR, ACTION_DATE) from AGING))\n"
                    + "			and (select DATEPART(HH, ACTION_DATE) from AGING) = (select DATEPART(HH, PREV_ACTION_DATE) from AGING)\n"
                    + "		) as BB" );
        }

        return sql.toString();
    }

}
