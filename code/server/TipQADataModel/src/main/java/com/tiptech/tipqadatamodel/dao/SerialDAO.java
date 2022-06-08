// LINT_TAG AD8FC659245337E21553B86F77275D6E3C6B2708A548540CF37C12B8849CDF86
package com.tiptech.tipqadatamodel.dao;

/**
 *
 * @author Paul
 */
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;

@Repository( value = "SerialDAO" )
@Transactional
public class SerialDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger( SerialDAO.class );

    @Autowired
    private SessionFactory sessionFactory;

    private void stgSerialAssignSelect(StringBuilder sb ) {
        sb.append( "SELECT ACCEPTED, \n" );       // 0
        sb.append( "AMBIENT, \n" );
        sb.append( "ASSET_ID, \n" );
        sb.append( "ATE, \n" );
        sb.append( "ATP, \n" );
        sb.append( "ATTACHMENT_GRP, \n" );        // 5
        sb.append( "BIT, \n" );
        sb.append( "BURNIN_TEMP, \n" );
        sb.append( "BURNIN_TEMP_DESC, \n" );
        sb.append( "BUSINESS_UNIT, \n" );
        sb.append( "CHAMBER, \n" );               // 10
        sb.append( "CHANNEL, \n" );
        sb.append( "COMPONENT, \n" );
        sb.append( "COMPONENT_SN, \n" );
        sb.append( "COMPVEND, \n" );
        sb.append( "CONCATENATED_UID, \n" );      // 15
        sb.append( "CONTRACT, \n" );
        sb.append( "CONTRACT_LINE, \n" );
        sb.append( "CREATE_CONFIGURATION, \n" );
        sb.append( "CUSTOMER_NUMBER, \n" );
        sb.append( "CUSTOM_POP_REVISION, \n" );   // 20
        sb.append( "CUST_SERIAL_NUMBER, \n" );
        sb.append( "CYCLE, \n" );
        sb.append( "DATE_CODE, \n" );
        sb.append( "DATE_CODE_QUANTITY, \n" );
        sb.append( "DEFECTNUM, \n" );             // 25
        sb.append( "DEFECT_POPUP_SN, \n" );
        sb.append( "DEFECT_QTY, \n" );
        sb.append( "DESIGNATE, \n" );
        sb.append( "ESS_SESSION_SN, \n" );
        sb.append( "ESS_SET_NUMBER, \n" );        // 30
        sb.append( "ESS_SET_POSITION, \n" );
        sb.append( "ESS_TESTDATE, \n" );
        sb.append( "ETI, \n" );
        sb.append( "FACTORY_CODE, \n" );
        sb.append( "FAILURE_GROUPING, \n" );      // 35
        sb.append( "FAILURE_PARENT, \n" );
        sb.append( "FAILURE_SN, \n" );
        sb.append( "FAIL_DEP_ON_ENV, \n" );
        sb.append( "FIELD1 NUMBER(10,6), \n" );
        sb.append( "FIELD10 NUMBER(10,6), \n" );  // 40
        sb.append( "FIELD11 VARCHAR2(40 CHAR), \n" );
        sb.append( "FIELD12 VARCHAR2(40 CHAR), \n" );
        sb.append( "FIELD13 VARCHAR2(40 CHAR), \n" );
        sb.append( "FIELD14 VARCHAR2(40 CHAR), \n" );
        sb.append( "FIELD15 VARCHAR2(40 CHAR), \n" ); // 45
        sb.append( "FIELD16 VARCHAR2(40 CHAR), \n" );
        sb.append( "FIELD17 VARCHAR2(40 CHAR), \n" );
        sb.append( "FIELD18 VARCHAR2(40 CHAR), \n" );
        sb.append( "FIELD19 VARCHAR2(40 CHAR), \n" );
        sb.append( "FIELD2 NUMBER(10,6), \n" );   // 50
        sb.append( "FIELD20 VARCHAR2(40 CHAR), \n" );
        sb.append( "FIELD3 NUMBER(10,6), \n" );
        sb.append( "FIELD4 NUMBER(10,6), \n" );
        sb.append( "FIELD5 NUMBER(10,6), \n" );
        sb.append( "FIELD6 NUMBER(10,6), \n" );   // 55
        sb.append( "FIELD7 NUMBER(10,6), \n" );
        sb.append( "FIELD8 NUMBER(10,6), \n" );
        sb.append( "FIELD9 NUMBER(10,6), \n" );
        sb.append( "FROM_HOST, \n" );
        sb.append( "FUNCTIONAL, \n" );            // 60
        sb.append( "HEAT_CODE, \n" );
        sb.append( "HOST_LAST_IMPORT_DATE, \n" );
        sb.append( "HOST_MRP_TYPE, \n" );
        sb.append( "HOST_ORGANIZATION, \n" );
        sb.append( "LABEL_PRINTED, \n" );         // 65
        sb.append( "LINE_QTY, \n" );
        sb.append( "LOCATE_CODE, \n" );
        sb.append( "LOT_CODE, \n" );
        sb.append( "NCNUMBER, \n" );
        sb.append( "NCSN, \n" );                  // 70
        sb.append( "NC_LETTER, \n" );
        sb.append( "NEXT_OPERATION_STEP_ORDER, \n" );
        sb.append( "NOTES_MTSN, \n" );
        sb.append( "OPCODE_REVISION, \n" );
        sb.append( "OPDATETIME, \n" );            // 75
        sb.append( "OPERATION, \n" );
        sb.append( "OPERATOR, \n" );
        sb.append( "OPERRESP, \n" );
        sb.append( "OTHER_DETECT, \n" );
        sb.append( "OTHER_DETECT_DESC, \n" );     // 80
        sb.append( "OTHER_ENV, \n" );
        sb.append( "PART_MOD_SN, \n" );
        sb.append( "PART_NUMBER, \n" );
        sb.append( "PART_REV, \n" );
        sb.append( "PHOTOMETRICS, \n" );          // 85
        sb.append( "PREV_WORK_ORDER, \n" );
        sb.append( "PROJECT, \n" );
        sb.append( "QUE_TIME_HRS, \n" );
        sb.append( "RAW_UID, \n" );
        sb.append( "RETEST_INSP, \n" );           // 90
        sb.append( "R_STATUS, \n" );
        sb.append( "SERIALNUM, \n" );
        sb.append( "SITE_CODE, \n" );
        sb.append( "SN_POPUP_TYPE, \n" );
        sb.append( "STATION, \n" );               // 95
        sb.append( "STEP_ORDER, \n" );
        sb.append( "STEP_ORDER_SUB, \n" );
        sb.append( "STORED_UID, \n" );
        sb.append( "SYSTEM, \n" );
        sb.append( "TEMP, \n" );                  // 100
        sb.append( "TEST_CYCLE, \n" );
        sb.append( "TEST_SET, \n" );
        sb.append( "TEST_TIME, \n" );
        sb.append( "TRACE_CODE, \n" );
        sb.append( "TRANSACTION_TYPE, \n" );      // 105
        sb.append( "TRANS_TMP_MTSN, \n" );
        sb.append( "USAGE_SN, \n" );
        sb.append( "VIB, \n" );
        sb.append( "VIBR_LVL, \n" );
        sb.append( "VIBR_LVL_DESC, \n" );         // 110
        sb.append( "VISUAL, \n" );
        sb.append( "VOLTAGE, \n" );
        sb.append( "WORK_CENTER, \n" );
        sb.append( "WORK_ORDER \n" );             // 114
    }

    private StgSerialAssign stgSerialAssignConvert(Object[] item ) {
        StgSerialAssign result = new StgSerialAssign();
        result.setAccepted( (String) item[0] );
        result.setAmbient( (String) item[1] );
        result.setAssetId( (String) item[2] );
        result.setAte( (String) item[3] );
        result.setAtp( (String) item[4] );
//        result.setAttachmentGrp( (long) item[5] );
        result.setBit( (String) item[6] );
        result.setBurninTemp( (String) item[7] );
        result.setBurninTempDesc( (String) item[8] );
        result.setBusinessUnit( (String) item[9] );
//        result.setChamber( (String) item[10] );
//        result.setChannel( (String) item[11] );
        result.setComponent( (String) item[12] );
        result.setComponentSn( (String) item[13] );
        result.setCompvend( (String) item[14] );
        result.setConcatenatedUid( (String) item[15] );
        result.setContract( (String) item[16] );
//        result.setContractLine( (String) item[17] );
        result.setCreateConfiguration( (String) item[18] );
        result.setCustSerialNumber( (String) item[19] );
//        result.setCustomPopRevision( (String) item[20] );
        result.setCustomerNumber( (String) item[21] );
        result.setCycle( (String) item[22] );
        result.setDateCode( (String) item[23] );
//        result.setDateCodeQuantity( (String) item[24] );
//        result.setDefectPopupSn( (String) item[25] );
//        result.setDefectQty( (String) item[26] );
        result.setDefectnum( (String) item[27] );
        result.setDesignate( (String) item[28] );
//        result.setEssSessionSn( (String) item[29] );
//        result.setEssSetNumber( (String) item[30] );
//        result.setEssSetPosition( (String) item[31] );
//        result.setEssTestdate( (String) item[32] );
        result.setEti( (String) item[33] );
        result.setFactoryCode( (String) item[34] );
        result.setFailDepOnEnv( (String) item[35] );
//        result.setFailureGrouping( (String) item[36] );
//        result.setFailureParent( (String) item[37] );
//        result.setFailureSn( (String) item[38] );
//        result.setField1( (String) item[39] );
//        result.setField10( (String) item[40] );
        result.setField11( (String) item[41] );
        result.setField12( (String) item[42] );
        result.setField13( (String) item[43] );
        result.setField14( (String) item[44] );
        result.setField15( (String) item[45] );
        result.setField16( (String) item[46] );
        result.setField17( (String) item[47] );
        result.setField18( (String) item[48] );
        result.setField19( (String) item[49] );
//        result.setField2( (String) item[50] );
        result.setField20( (String) item[51] );
//        result.setField3( (String) item[52] );
//        result.setField4( (String) item[53] );
//        result.setField5( (String) item[54] );
//        result.setField6( (String) item[55] );
//        result.setField7( (String) item[56] );
//        result.setField8( (String) item[57] );
//        result.setField9( (String) item[58] );
        result.setFromHost( (String) item[59] );
        result.setFunctional( (String) item[60] );
        result.setHeatCode( (String) item[61] );
        result.setHostLastImportDate( (Date) item[62] );
        result.setHostMrpType( (String) item[63] );
        result.setHostOrganization( (String) item[64] );
        result.setLabelPrinted( (String) item[65] );
//        result.setLineQty( (String) item[66] );
        result.setLocateCode( (String) item[67] );
        result.setLotCode( (String) item[68] );
        result.setNcLetter( (String) item[69] );
        result.setNcnumber( (String) item[70] );
//        result.setNcsn( (String) item[71] );
//        result.setNextOperationStepOrder( (String) item[72] );
//        result.setNotesMtsn( (String) item[73] );
//        result.setOpcodeRevision( (String) item[74] );
        result.setOpdatetime( (Date) item[75] );
        result.setOperation( (String) item[76] );
        result.setOperator( (String) item[77] );
        result.setOperresp( (String) item[78] );
        result.setOtherDetect( (String) item[79] );
        result.setOtherDetectDesc( (String) item[80] );
        result.setOtherEnv( (String) item[81] );
//        result.setPartModSn( (String) item[82] );
        result.setPartNumber( (String) item[83] );
        result.setPartRev( (String) item[84] );
        result.setPhotometrics( (String) item[85] );
        result.setPrevWorkOrder( (String) item[86] );
        result.setProject( (String) item[87] );
//        result.setQueTimeHrs( (String) item[88] );
        result.setrStatus( (String) item[89] );
        result.setRawUid( (String) item[90] );
        result.setRetestInsp( (String) item[91] );
        result.setSerialnum( (String) item[92] );
        result.setSiteCode( (String) item[93] );
        result.setSnPopupType( (String) item[94] );
        result.setStation( (String) item[95] );
//        result.setStepOrder( (String) item[96] );
//        result.setStepOrderSub( (String) item[97] );
        result.setStoredUid( (String) item[98] );
//        result.setSystem( (String) item[99] );
        result.setTemp( (String) item[100] );
        result.setTestCycle( (String) item[101] );
        result.setTestSet( (String) item[102] );
        result.setTestTime( (String) item[103] );
        result.setTraceCode( (String) item[104] );
//        result.setTransTmpMtsn( (String) item[105] );
        result.setTransactionType( (String) item[106] );
//        result.setUsageSn( (String) item[107] );
        result.setVib( (String) item[108] );
        result.setVibrLvl( (String) item[109] );
        result.setVibrLvlDesc( (String) item[110] );
        result.setVisual( (String) item[111] );
        result.setVoltage( (String) item[112] );
        result.setWorkCenter( (String) item[113] );
        result.setWorkOrder( (String) item[114] );

        return result;
    }

    public long getStgSerialAssignCount(Session session, List<String> buList, String partNumber, String serialNum, String opCode, boolean allPartFilter) {
        StringBuilder sb = new StringBuilder( 256 );

        sb.append( "SELECT COUNT(1) \n" );
        sb.append( "FROM STG_SERIAL_ASSIGN SERIAL\n" );
        if(allPartFilter) {
            sb.append(getPartNumberInnerJoinSQL("SERIAL.PART_NUMBER"));
        }
        sb.append( "WHERE SERIAL.BUSINESS_UNIT IN ( :buList ) \n" );
//        sb.append( "AND PART_NUMBER IN ( :partList ) \n" );

        sb.append( "AND SERIAL.SERIALNUM = :serialNum \n" );
        sb.append( "AND SERIAL.OPERATION = :operation ");
        if(!allPartFilter) {
            sb.append(" AND SERIAL.PART_NUMBER = :partNumber \n");
        }

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.setParameterList( "buList", buList );
//        query.setParameterList( "partList", partList );
        query.setParameter( "serialNum", serialNum );
        query.setParameter( "operation", opCode );
        if(!allPartFilter) {
            query.setParameter( "partNumber", partNumber );
        }

        long result = ((Number) query.uniqueResult()).longValue();

        return result;
    }

    public StgSerialAssign getLastSnTransTmp (List<String> buList, List<String> partList, String serialNum ) throws Exception {
        StringBuilder sb = new StringBuilder( 2560 );

        stgSerialAssignSelect( sb );

        sb.append( "FROM STG_SERIAL_ASSIGN \n" );
        sb.append( "WHERE BUSINESS_UNIT IN ( :buList ) \n" );
        sb.append( "AND PART_NUMBER IN ( :partList ) \n" );
        sb.append( "AND SERIALNUM = :serialNum \n" );
        sb.append( "ORDER BY OPDATETIME DESC \n" );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( StgSerialAssign.class );

        query.setParameterList( "buList", buList );
        query.setParameterList( "partList", partList );
        query.setParameter( "serialNum", serialNum );

        List<Object[]> qlist = query.list();
        StgSerialAssign response = null;
        if ( qlist != null && qlist.size() > 0 ) {
            // most recent record
            response = stgSerialAssignConvert( qlist.get( 0 ) );
        }
        return response;
    }

    public SnTransCurr getSnTransCurr ( Session session, List<String> buList, String partNumber, String serialNum, boolean allPartFilter) throws Exception {
        StringBuilder sb = new StringBuilder( 256 );
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append("SELECT \n");
        }else{
            sb.append("SELECT TOP 1 \n");
        }
        sb.append( " A.* \n" );
        sb.append( "FROM SN_TRANS_CURR A\n" );
        if(allPartFilter) {
            sb.append(getPartNumberInnerJoinSQL("A.PART_NUMBER"));
        }
        sb.append( "WHERE A.BUSINESS_UNIT IN ( :buList ) \n" );
        if (!allPartFilter) {
            sb.append( "AND A.PART_NUMBER = :partNumber \n" );
        }
        sb.append( "AND A.SERIALNUM = :serialNum \n" );
        sb.append( "AND A.R_STATUS = 'A' \n" );
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sb.append(" AND ROWNUM = 1 \n");
        }
        sb.append(" ORDER BY A.SN_TRANS_CURR_PK DESC");

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( SnTransCurr.class );

        query.setParameterList( "buList", buList );
//        query.setParameterList( "partList", partList );
        query.setParameter( "serialNum", serialNum );
        if(!allPartFilter) {
            query.setParameter("partNumber", partNumber);
        }
        List<SnTransCurr> qlist;
        try {
             qlist = query.list();
        } catch (Exception e) {
            logger.error("Single quote query: " + query.getQueryString());
            logger.error("Single quote query parameter: BU List: " + StringUtils.join(buList, ", "));
            logger.error("Single quote query parameter: Serial Number: " + serialNum);
            logger.error("Single quote exception: " + e.getMessage(), e);
            throw e;
        }

        SnTransCurr response = null;
        if ( qlist != null && qlist.size() > 0 ) {
            // most recent record
            response = qlist.get( 0 );
        }
        return response;
    }
}
