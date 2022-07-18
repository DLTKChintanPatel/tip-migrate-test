// LINT_TAG 9C3948E0A4B3685AE1AEAC0320E2C651C1FAA195AED31B6A54FAA32C8ADB8265
package com.tiptech.tipqadatamodel.dao;

/**
 *
 * @author Paul
 */
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberRangeResponseDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.tuple.ImmutableTriple;
import org.apache.commons.lang3.tuple.Triple;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Repository( value = "SerialDAO" )
@Transactional
public class SerialDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger( SerialDAO.class );

    @Autowired
    private SessionFactory sessionFactory;
    @Autowired
    private ItemDAO itemDAO;
    @Autowired
    private GSerialAssignDAO serialAssignDAO;
    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;
    @Autowired
    private AgentLog agentLog;
    @Autowired
    private BusinessUnitDAO  businessUnitDAO;
    @Autowired
    private RiSerialsDAO riSerialsDAO;
    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;
    @Autowired
    private StgSerialAssignDAO stgSerialAssignDAO;
    private boolean isSuccessful;
    private String errMessage;
    private Integer messageCode;
    private String messageText;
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

    public boolean autoAssignSerialToWorkOrder(AgentInfoDTO agentInfo, StgWorkOrder workOrder, SnSetup snSetup, GItemMaster itemMaster,
                                               GBusinessUnit buObject, long logId, List<AgentLogDTO> logs, GWorkOrderType workOrderType) throws Exception {
        if(isNull(buObject)) {
            return false;
        }
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        GItemMaster itemFamily = null;
        if(itemMaster != null) {
            itemFamily = itemDAO.getPartFamily(itemMaster.getPartFamily(), buList);
            if(itemFamily != null && itemFamily.getPartNumber().equals(workOrder.getPartNumber())) {
                itemFamily= itemMaster;
            }
        }
        if (!commonValidationForAutoAssignSnToWo(agentInfo, workOrder, itemMaster, itemFamily, logId, logs)) {
            return false;
        }
        List<GSerialAssign> existingSerialList = serialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        List<StgSerialAssign> existingIntSerialList = stgWorkOrderDAO.getStgSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingIntSerialList.size();
        if (totalSn >= orderQty) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and STG_SERIAL_ASSIGN combined %d already met or exceeds the Quantity Requested %d",
                            workOrder.getWorkOrder(), totalSn, orderQty), logs);
            return false;
        }

        GItemMaster itemMasterForGeneration = itemMaster;
        if("F".equals(itemMaster.getSerialNumberUniqueness())) {
            itemMasterForGeneration = itemFamily;
        }
        Integer quantity = orderQty - totalSn;
        List<String> autoAssignSerials = autoGenerateSerialNumber(itemMasterForGeneration, quantity,
                workOrder.getWorkOrder(), logId, agentInfo, logs);
        // vm.domain.currentBuRecord.activateOutSnAssignments
        String fromHostSnFlag = "F";
        if("T".equals(buObject.getActivateOutSnAssignments())) {
            fromHostSnFlag = "T";
        }

        List<StgSerialAssign> newSnList = new ArrayList<>();
        String lastSn = itemMasterForGeneration.getLastSerialNumberUsed();
        Date currentTime = dateUtils.getCurrentUTCDate();
        for (String serialSn : autoAssignSerials) {
            StgSerialAssign newSn = new StgSerialAssign();
            setSerialNumberAssignObj(newSn, workOrder, currentTime, agentInfo, buObject, itemMaster, workOrderType, serialSn, snSetup, fromHostSnFlag);
            newSnList.add(newSn);
            lastSn = serialSn;
        }
        stgSerialAssignDAO.saveOrUpdateStgSerialAssign(newSnList, logId, agentInfo, logs);

        itemMasterForGeneration.setLastSerialNumberUsed(lastSn);
        saveOrUpdate(itemMasterForGeneration);
        return true;
    }

    public boolean autoAssignSerialToWorkOrderForSingleQty(AgentInfoDTO agentInfo, StgWorkOrder workOrder, SnSetup snSetup,
                                                           GItemMaster itemMaster, GBusinessUnit buObject, long logId, GWorkOrderType workOrderType, List<StgSerialAssign> finalList, List<AgentLogDTO> logs) throws SQLException, IOException {
        if(isNull(buObject)) {
            return false;
        }
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        GItemMaster itemFamily = new GItemMaster();
        if(itemMaster != null) {
            BeanUtils.copyProperties(itemMaster, itemFamily);
            if(itemMaster.getPartFamily() != null && !itemMaster.getPartFamily().equals(workOrder.getPartNumber())) {
                itemFamily = itemDAO.getPartFamily(itemMaster.getPartFamily(), buList);
            }
        }
        if (!commonValidationForAutoAssignSnToWo(agentInfo, workOrder, itemMaster, itemFamily, logId, logs)) {
            return false;
        }
        List<GSerialAssign> existingSerialList = serialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        List<StgSerialAssign> existingStgSerialList = stgWorkOrderDAO.getStgSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingStgSerialList.size() + finalList.size();
        if (totalSn >= orderQty) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and STG_SERIAL_ASSIGN combined %d already met or exceeds the Quantity Requested %d",
                            workOrder.getWorkOrder(), totalSn, orderQty), logs);
            return false;
        }
        String startingSn = null;
        boolean lastSerialNumberExist = !isNullorEmpty(itemFamily.getLastSerialNumberUsed());
        if (!isNullorEmpty(itemFamily.getLastSerialNumberUsed())) {
            startingSn = itemFamily.getLastSerialNumberUsed();
        } else {
            startingSn = itemFamily.getStartingSerialNumber();
        }

        Integer quantity = 1;

        List<String> autoAssignSerials = autoGenerateSerialNumber(itemMaster, quantity, workOrder.getWorkOrder(), logId, agentInfo, logs);
        // we need quantity number of serials after the lastSn; so we are taking one extra and will ignore the lastSn while saving

        List<StgSerialAssign> newSnList = new ArrayList<>();
        String lastSn = itemFamily.getLastSerialNumberUsed();
        Date currentTime = dateUtils.getCurrentUTCDate();
        String fromHostSnFlag = "F";
        if("T".equals(buObject.getActivateOutSnAssignments())) {
            fromHostSnFlag = "T";
        }
        for (String serialSn : autoAssignSerials) {
            if(lastSerialNumberExist && startingSn != null && serialSn.equals(startingSn)) {
                continue;
            }
            StgSerialAssign newSn = new StgSerialAssign();
            setSerialNumberAssignObj(newSn, workOrder, currentTime, agentInfo, buObject, itemMaster, workOrderType, serialSn, snSetup, fromHostSnFlag);
            newSnList.add(newSn);
            lastSn = serialSn;
        }
        if (!newSnList.isEmpty()) {
            finalList.add(newSnList.get(0));
        }
        itemFamily.setLastSerialNumberUsed(lastSn);
        saveOrUpdate(itemFamily);
        return true;
    }


    public void setSerialNumberAssignObj(StgSerialAssign newSn, StgWorkOrder workOrder, Date currentTime, AgentInfoDTO agentInfo, GBusinessUnit buObject,
                                         GItemMaster itemMaster, GWorkOrderType workOrderType, String serialSn, SnSetup snSetup, String fromHostSnFlag) {
        newSn.setSerialnum(serialSn);
        newSn.setPartNumber(workOrder.getPartNumber());
        newSn.setWorkOrder(workOrder.getWorkOrder());
        newSn.setHostOrganization(workOrder.getHostOrganization());
        newSn.setComponent(workOrder.getPartNumber());
        newSn.setPartRev(workOrder.getPartRevision());
        newSn.setLotCode("T".equals(buObject.getWorkOrderAsLotCode()) ? workOrder.getWorkOrder():workOrder.getLotCode());
        newSn.setrStatus("A");
        newSn.setOperation(snSetup.getDefaultOpcodeConfig());
        newSn.setOpdatetime(currentTime);
        newSn.setLabelPrinted("F");
        newSn.setOperator("system");
        newSn.setFromHost(fromHostSnFlag);
        newSn.setBusinessUnit(workOrder.getBusinessUnit());
        String autoCreateConfig = "F";
        if ("T".equals(buObject.getAutoCreateConfiguration())
                && "T".equals(itemMaster.getConfigurationRequired())
                && workOrder.getOrderQty() != null
                && workOrder.getOrderQty().compareTo(BigDecimal.ZERO) > 0
                && workOrderType != null
                && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
            autoCreateConfig = "T";
        }
        newSn.setCreateConfiguration(autoCreateConfig);
        newSn.setHostMrpType(agentInfo.getMrpType());
        newSn.setHostLastImportDate(currentTime);
    }

    private List<String> autoGenerateSerialNumber(GItemMaster itemMasterForGeneration, int targetNumberOfSerials,
                                                  String workOrder, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws IOException, SQLException {
        logger.debug(String.format("Start 'autoGenerateSerialNumber' - WorkOrder : %s, PartNumber : %s, TargetNumberOfSerials : %d",
                workOrder, itemMasterForGeneration.getPartNumber(), targetNumberOfSerials));
        List<String> serialList = new ArrayList<>();
        boolean removeStarting = false;
        String startingSerial = "";
        String endingSerial = "";
        String serialPattern = "";
        GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(itemMasterForGeneration.getPartNumber(), itemMasterForGeneration.getBusinessUnit());
        if (gItemMasterExt != null && "T".equals(gItemMasterExt.getAutoGenSnWorkOrder())) {
            if(targetNumberOfSerials == 1) {
                serialPattern = workOrder;
                endingSerial = workOrder;
            } else if(targetNumberOfSerials > 1){
                serialPattern = workOrder + "-" + gItemMasterExt.getWoSnSuffPattern();
                startingSerial = workOrder + "-" + getWoFirstSn(gItemMasterExt.getWoSnSuffPattern());
            }
        } else if (!isNullorEmpty(itemMasterForGeneration.getLastSerialNumberUsed())) {
            startingSerial = itemMasterForGeneration.getLastSerialNumberUsed();
            removeStarting = true;
            targetNumberOfSerials += 1;
            serialPattern = itemMasterForGeneration.getPatternNumber();
        } else if (!isNullorEmpty(itemMasterForGeneration.getStartingSerialNumber())) {
            startingSerial = itemMasterForGeneration.getStartingSerialNumber();
            serialPattern = itemMasterForGeneration.getPatternNumber();
        }

        if(serialPatternMatch(serialPattern, startingSerial) || serialPatternMatch(serialPattern, endingSerial)){
            SerialNumberRangeRequestDTO serialNumberRangeRequestDTO = new SerialNumberRangeRequestDTO();
            serialNumberRangeRequestDTO.setStartingSerial(startingSerial);
            if(!isNullorEmpty(itemMasterForGeneration.getEndingSerialNumber()) && isNullorEmpty(endingSerial) && !agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue()) ) {
                serialNumberRangeRequestDTO.setEndingSerial(itemMasterForGeneration.getEndingSerialNumber());
            } else {
                serialNumberRangeRequestDTO.setEndingSerial(endingSerial);
            }
            serialNumberRangeRequestDTO.setBusinessUnit(itemMasterForGeneration.getBusinessUnit());
            serialNumberRangeRequestDTO.setPartNumber(itemMasterForGeneration.getPartNumber());
            serialNumberRangeRequestDTO.setSerialPattern(serialPattern);
            serialNumberRangeRequestDTO.setQuantity(targetNumberOfSerials);
            serialNumberRangeRequestDTO.setRemoveStarting(removeStarting);
            serialNumberRangeRequestDTO.setCheckDupPnSn("P");
            serialNumberRangeRequestDTO.setModuleType("G");
            serialNumberRangeRequestDTO.setSnUniqueOrSnPn("P");

            SerialNumberRangeResponseDTO responseDTO = getSerialNumberRangeAuto(serialNumberRangeRequestDTO);
            if(!isNullorEmpty(responseDTO.getMessage())){
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Unable to auto assign work order serial numbers because %s",
                                workOrder, responseDTO.getMessage()), logs);
            }else{
                serialList = responseDTO.getSerialNumbers();
            }
        }
        return serialList;
    }

    public SerialNumberRangeResponseDTO getSerialNumberRangeAuto ( SerialNumberRangeRequestDTO requestDTO ) {
        Session session = sessionFactory.getCurrentSession();
        return getSerialNumberRange(session, requestDTO, true);
    }

    public SerialNumberRangeResponseDTO getSerialNumberRange ( Session session, SerialNumberRangeRequestDTO requestDTO, boolean isAutoGenerateSerial ) {
        isSuccessful = true;
        errMessage = "";
        messageCode = 0;
        messageText = "";

        List<String> serials = new ArrayList<>();
        SerialNumberRangeResponseDTO responseDTO = new SerialNumberRangeResponseDTO();

        // get special character handling, if any
        String busUnit = requestDTO.getBusinessUnit();
        GBusinessUnit gBusUnit = null;
        if ( businessUnitDAO != null ) {
            gBusUnit = businessUnitDAO.getGBusinessUnit( busUnit, session );
        }
        Pattern specialPat = null;
        String specialChars = null;

        if ( gBusUnit != null && "T".equals( gBusUnit.getActivateSnSpecialChars() ) && StringUtils.isNotEmpty( gBusUnit.getSpecialCharacters() ) ) {
            boolean specialCheck = true;
            if ( StringUtils.isNotEmpty( requestDTO.getPartNumber() ) ) {
                List<String> buList = businessUnitDAO.getChildBusinessUnits( session, busUnit );
                GItemMaster part = itemDAO.getItemMaster( requestDTO.getPartNumber(), buList, session );
                if ( part != null && "T".equals( part.getAllowSnSpecialChars() ) ) {
                    specialCheck = false;
                }
            }
            if ( specialCheck ) {
                specialChars = gBusUnit.getSpecialCharacters();
                specialPat = getRegexFromCommaString( specialChars );
            }
        }

        //
        if ( isNullorEmpty( requestDTO.getStartingSerial() ) && isNullorEmpty( requestDTO.getEndingSerial() ) ) {
            isSuccessful = false;
            messageCode = 5;
            errMessage = "Invalid SerialRange request : no Starting or Ending Serial";
        } else {
            getUniqueSerials(session, serials, requestDTO, specialPat, isAutoGenerateSerial);
        }

        if ( isSuccessful ) {
            responseDTO.setSerialNumbers( serials );
        } else {
            responseDTO.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
            responseDTO.setMessage( errMessage );
            responseDTO.setMessageCode( messageCode );
            responseDTO.setMessageText( messageText );
        }

        return responseDTO;
    }
    public String getWoFirstSn(String pattern) {
        char[] charPattern = pattern.toCharArray();
        for (int i=0; i<pattern.length(); i++) {
            if(charPattern[i] == '#' && i < pattern.length()-1){
                charPattern[i] = '0';
            } else if (charPattern[i] == '#' && i == pattern.length()-1) {
                charPattern[i] = '1';
            }
        }
        return String.valueOf(charPattern);
    }

    public boolean serialPatternMatch ( String snPattern, String serialNumber ) {
        boolean serialPassed = true;
        int pos = 0;
        char[] pattern = snPattern.toUpperCase().toCharArray();
        char[] serial = serialNumber.toUpperCase().toCharArray();

        if(serialNumber.length() != snPattern.length() && !snPattern.contains("?") && !snPattern.contains("\\")) { // DDD: might need refactoring. Do not have time to do that 9/21/18
            serialPassed = false;
        }
        else{
            OUTER:
            for ( int i = 0; i <= pattern.length - 1; i++ ) {
                if ( serial.length < pos ) {
                    serialPassed = false;
                    break;
                }

                switch ( pattern[i] ) {
                    case '#': // numeric character expected
                        if ( !Character.isDigit( serial[pos] ) ) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                    case '^': // alpha character expected
                        if ( !Character.isLetter( serial[pos] ) ) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                    case '?': // numeric range 1-n expected
                        if ( !Character.isDigit( serial[pos] ) ) {
                            serialPassed = false;
                            break OUTER;
                        } else {
                            for ( int x = pos; x <= serial.length - 1; x++ ) {
                                if ( ( serial.length <= pos + 1 ) || !Character.isDigit( serial[pos + 1] ) ) {
                                    break;
                                }
                                pos++;
                            }
                        }
                        break;
                    case '\\':
                        if (i + 2 < pattern.length) {
                            if (pos + 1 >= serial.length) {
                                serialPassed = false;
                                break OUTER;
                            }
                            if (pattern[i + 1] == 'M' && pattern[i + 2] == 'M') {
                                if(serial[pos] == '0') {
                                    if(serial[pos + 1] == '0' || !Character.isDigit(serial[pos + 1])) {
                                        serialPassed = false;
                                        break OUTER;
                                    } else {
                                        pos++;
                                        i += 2;
                                    }
                                } else if(serial[pos] == '1') {
                                    if(serial[pos + 1] != '0' && serial[pos + 1] != '1' && serial[pos + 1] != '2') {
                                        serialPassed = false;
                                        break OUTER;
                                    } else {
                                        pos++;
                                        i += 2;
                                    }
                                } else {
                                    serialPassed = false;
                                    break OUTER;
                                }
                            } else if (pattern[i + 1] == 'Y' && pattern[i + 2] == 'Y') {
                                if(i + 4 < pattern.length) {
                                    if(pos + 3 >= serial.length) {
                                        serialPassed = false;
                                        break OUTER;
                                    }
                                    if (pattern[i + 3] == 'Y' && pattern[i + 4] == 'Y') {
                                        if (Character.isDigit(serial[pos]) && serial[pos] != '0' &&
                                                Character.isDigit(serial[pos + 1]) &&
                                                Character.isDigit(serial[pos + 2]) &&
                                                Character.isDigit(serial[pos + 3])) {
                                            pos += 3;
                                            i += 4;
                                        }
                                    } else {
                                        if(Character.isDigit(serial[pos]) && Character.isDigit(serial[pos + 1])) {
                                            pos++;
                                            i += 2;
                                        } else {
                                            serialPassed = false;
                                            break OUTER;
                                        }
                                    }
                                } else {
                                    if(Character.isDigit(serial[pos]) && Character.isDigit(serial[pos + 1])) {
                                        pos++;
                                        i += 2;
                                    } else {
                                        serialPassed = false;
                                        break OUTER;
                                    }
                                }
                            } else {
                                if ( pattern[i] != serial[pos] ) {
                                    serialPassed = false;
                                    break OUTER;
                                }
                            }
                        } else {
                            if ( pattern[i] != serial[pos] ) {
                                serialPassed = false;
                                break OUTER;
                            }
                        }
                        break;
                    default: // liternal match expected
                        if ( pattern[i] != serial[pos] ) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                }
                pos++;
            }
        }

        return serialPassed;
    }

    public Pattern getRegexFromCommaString ( String cs ) {
        if ( org.apache.commons.lang.StringUtils.isEmpty( cs ) ) {
            return null;
        }
        StringBuilder sb = new StringBuilder( 100 );
        String arr[] = cs.split( "," );
        for ( String item : arr ) {
            if ( sb.length() > 0 ) {
                sb.append( "|" );
            }
            sb.append( Pattern.quote( item ) );
        }
        Pattern pat = Pattern.compile( sb.toString() );
        logger.debug( "getSerialDisallowRegex :" + pat.pattern() + ":" );
        return pat;
    }

    private boolean commonValidationForAutoAssignSnToWo(AgentInfoDTO agentInfo, StgWorkOrder workOrder, GItemMaster itemMaster, GItemMaster partFamily,
                                                        long logId, List<AgentLogDTO> logs) throws SQLException, IOException {
        if (itemMaster == null) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Unable to auto assign work order serial numbers because Item Master record for %s could not found",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
            return false;
        }

        if ("F".equals(itemMaster.getSerialNumberUniqueness()) && partFamily == null) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The PartFamily %s from Work Order Part not found in the Item Master",
                            workOrder.getWorkOrder(), itemMaster.getPartFamily()), logs);
            return false;
        }

        GItemMaster itemMasterForGeneration = itemMaster;

        if("F".equals(itemMaster.getSerialNumberUniqueness())) {
            itemMasterForGeneration = partFamily;
        }

        if (!"T".equals(itemMaster.getTraceBySerialNumber())) {
            agentLog.addAgentLogDetails( agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Part %s is not Traced By Serial Number",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
            return false;
        }
        if (itemMasterForGeneration != null) {
            if (!"I".equals(itemMasterForGeneration.getAutoGenSerialNumber())) {
                agentLog.addAgentLogDetails( agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Auto Generate Serial Numbers is not set \"From Interface\" for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                return false;
            }
            GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(itemMaster.getPartNumber(), itemMaster.getBusinessUnit());
            if (gItemMasterExt != null && "T".equals(gItemMasterExt.getAutoGenSnWorkOrder())) {
                if (isNullorEmpty(gItemMasterExt.getWoSnSuffPattern())) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Pattern Format is empty for Part %s",
                                    workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                    return false;
                }
            } else {
                if (isNullorEmpty(itemMasterForGeneration.getStartingSerialNumber())) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Starting Serial Number is empty for Part %s",
                                    workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                    return false;
                }
                if (isNullorEmpty(itemMasterForGeneration.getSerialNumberUniqueness())) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Uniqueness Control is not set for Part %s",
                                    workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                    return false;
                }
                if ("F".equals(itemMasterForGeneration.getSerialNumberUniqueness()) && isNullorEmpty(itemMasterForGeneration.getPartFamily())) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Uniqueness Control is set to Part Family but Part Family is empty for Part %s",
                                    workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                    return false;
                }
                if (isNullorEmpty(itemMasterForGeneration.getPatternNumber())) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Pattern Format is empty for Part %s",
                                    workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                    return false;
                }
            }
        }
        return true;
    }

    public void getUniqueSerials(Session session, List<String> serials, SerialNumberRangeRequestDTO requestDTO, Pattern specialPat, boolean isAutoGenerateSerial) {
        logger.debug(String.format("Start 'getUniqueSerials' - StartingSerial : %s, EndingSerial : %s, SerialPattern : %s, PartNumber : %s, IsRemoveStarting : %b",
                requestDTO.getStartingSerial(), requestDTO.getEndingSerial(), requestDTO.getSerialPattern(), requestDTO.getPartNumber(), isAutoGenerateSerial));
        logger.debug(String.format("Before generate Serials List : %s", serials));
        if ( isNullorEmpty( requestDTO.getSerialPattern() ) ) {
            List<String> tempSerials = getSerialNoPattern( requestDTO, session );
            serials.addAll(tempSerials);
        } else {
            List<String> tempSerials = getSerialWithPattern( requestDTO, session );
            serials.addAll(tempSerials);
        }
        logger.debug(String.format("After generate Serials List : %s", serials));
        // serial special char check
        if ( specialPat != null ) {
            List<String> res = checkSpecialCharacters( specialPat, serials );
            if ( !res.isEmpty() ) {
                for ( String s : res ) {
                    serials.remove( s );
                }
            }
        }
        logger.debug(String.format("After remove specialPat, Serials List : %s", serials));

        if (serials.size() > 1 && requestDTO.isRemoveStarting()) {
            serials.remove(0);
            logger.debug(String.format("After RemoveStarting, Serials List : %s", serials));
        }

        if ( isSuccessful && !"N".equals( requestDTO.getCheckDupPnSn() ) && !isNullorEmpty( requestDTO.getModuleType() ) ) {
            List<String> duplicateSerials = new ArrayList<>();
            validateDuplicateSerial( session, serials, requestDTO, duplicateSerials );

            if(isAutoGenerateSerial && !duplicateSerials.isEmpty()) {
                requestDTO.setStartingSerial(serials.get(serials.size() - 1));
                requestDTO.setRemoveStarting(true);
                requestDTO.setQuantity(duplicateSerials.size()+1);

                serials.removeAll(duplicateSerials);
                logger.debug(String.format("After remove duplicate, Serials List : %s", serials));
                List<String> newSerialsToReplace = new ArrayList<>();

                isSuccessful = true;
                errMessage = "";
                messageCode = 0;
                messageText = "";
                getUniqueSerials(session, newSerialsToReplace, requestDTO, specialPat, isAutoGenerateSerial);
                serials.addAll(newSerialsToReplace);
                logger.debug(String.format("After add newSerialsToReplace, Serials List : %s", serials));
            }

        }
    }

    private void validateDuplicateSerial ( Session session, List<String> serials, SerialNumberRangeRequestDTO requestDTO, List<String> duplicateSerials ) {

        boolean serialExists;
        Set<String> newSerials = new HashSet<>( serials );

        List<String> buList = getRelatedBusinessUnits(session, requestDTO.getBusinessUnit());

        switch ( requestDTO.getModuleType() ) {
            case "SI":
                List<RiSerial> riSerials = riSerialsDAO.getRiSerialsByBU( session, requestDTO.getBusinessUnit() );
                for ( RiSerial serial : riSerials ) {
                    serialExists = newSerials.contains( serial );
                    if ( serialExists ) {
                        isSuccessful = false;
                        messageCode = 4;
                        errMessage = "Duplicate serial number.";
                        return;
                    }
                }
                break;
            case "G":
                List<String> duplicateSerialTemp = gSerialAssignDAO.checkForDuplicateSerials( session, serials, requestDTO.getSnUniqueOrSnPn(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit() );
                duplicateSerials.addAll(duplicateSerialTemp);
                if ( !duplicateSerials.isEmpty() ) {
                    isSuccessful = false;
                    messageCode = 4;
                    errMessage = "SERIAL_ALREADY_EXISTS";
                    return;
                }
                break;
            case "GCUST":
                serialExists = gSerialAssignDAO.checkForDuplicateCustSerials( session, serials, requestDTO.getSnUniqueOrSnPn(), requestDTO.getPartNumber(), buList );
            default:
                break;
        }
    }

    public List<String> getRelatedBusinessUnits(Session session, String businessUnit) {
        Set<String> bus = new HashSet<>();

        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(businessUnit, session);


        if(bu != null) {
            bus.add(bu.getBusinessUnit());
            List<String> res = businessUnitDAO.getChildBusinessUnits(session, businessUnit);
            bus.addAll(res);
            String parent = bu.getParentBu();
            if(org.apache.maven.shared.utils.StringUtils.isNotEmpty(parent) ) {
                res = businessUnitDAO.getChildBusinessUnits(session, parent);
                bus.addAll(res);
            }
        }

        List<String> response = new ArrayList<>();
        response.addAll(bus);

        return response;
    }

    private List<String> getSerialNoPattern ( SerialNumberRangeRequestDTO requestDTO, Session session ) {
        List<String> serials = new ArrayList<>();
        StringBuilder patternEnd = new StringBuilder();
        String startingSn = requestDTO.getStartingSerial();
        String endingSn = requestDTO.getEndingSerial();
        Integer quantity = requestDTO.getQuantity();
        char s;

        // Only 1 SN and no pattern, ignore qty and return the SN
//        if (!startingSn.isEmpty() && endingSn.isEmpty()) {
        if ( StringUtils.isNotEmpty( startingSn ) && StringUtils.isEmpty( endingSn ) ) {
            serials.add( startingSn );
        } else if ( StringUtils.isEmpty( startingSn ) && StringUtils.isNotEmpty( endingSn ) ) {
            serials.add(endingSn);
        } else if (startingSn.length() != endingSn.length()) {
            errMessage = "START_END_SERIAL_LENGTH_NOT_MATCH";
            isSuccessful = false;
            messageCode = 0;
        } else {
            // We need to figure out ending commonality and create a psuedo pattern to increment numeric
            for ( int i = startingSn.length() - 1; i > 0; i-- ) {
                s = startingSn.charAt( i );
                if ( s == endingSn.charAt( i ) && !Character.isDigit( s ) ) {
                    patternEnd.insert( 0, s );
                } else {
                    break;
                }
            }

            if ( patternEnd.length() > 0 ) {
                startingSn = startingSn.substring( 0, ( startingSn.length() - patternEnd.length() ) );
            }

            boolean intRange = false;
            if ( StringHelper.isValidInteger(startingSn) && StringHelper.isValidInteger(endingSn) && startingSn.length() != endingSn.length()) {
                intRange = true;
            }

            serials = getSerialNumbers( startingSn, endingSn, quantity, "", patternEnd.toString(), intRange, requestDTO, session );

            String lastSn = serials.get( serials.size() - 1 );
            if (!isNullorEmpty( endingSn ) && !lastSn.equals( endingSn ) ) {
                isSuccessful = false;
                if ( serials.size() == 1000) {
                    errMessage = "START_END_SERIAL_INVALID";
                    messageCode = 0;
                } else {
                    messageCode = 1;
                    messageText = lastSn;
                    errMessage = "Ending Serial Number does not match expected value of " + lastSn;
                }
                serials.clear();
            }
        }

        return serials;
    }

    // Serial Numbers with a Pattern
    //
    //For our first phase we need to support:
    //   # = a numeric position
    //   ^ = an alpha position
    //   ? = numeric of 1 or more positions
    //   A-Z, 0-9, - = literal alpha character
    //   0-9 = literal numeric character
    //
    //Pattern Examples:
    //  PATTERN FORMAT    SERIAL #s         EXPLANATION
    //  --------------    ---------------   ---------------
    //  ^^###             DJ505             Any 2 alpha characters are acceptable in position
    //  D^###             DJ505             D is forced in position 1 -  the second alpha can vary
    //  4^^###            4DJ505            4 is forced as the first character followed by any 2 alpha characters
    //  4^^###4D          4DJ5144D          the serial number DJ514 is surrounded by hard coded numeric and alpha characters.
    //  ##^^              10AY to 10BC      Pattern Serial Generations always work from right to left  (Alpha) 10AY, 10AZ, 10BA, 10BB, 10BC
    //  ^^##              AA10 to AA13      Pattern Serial Generations always work from right to left  (Numeric) AA10. AA11, AA12, AA13
    //  SN?               SN95 to SN105     Sequence of numbers where the ending serial number has more numeric characters than the starting serial number.
    //                                      SN95 to SN105 will propagate a list as SN95, SN96, SN97, SN98, SN99, SN100, SN101, SN102, SN103, SN104, SN105
    //  AA-###            AA-101            Example of hard-coded with special characters (dash in-between hard-coded alpha and numbers).
    //  ^^^^-^^-##        TQA-SN-01         Sequence of alpha numeric characters that are divided by more than one (hard-coded) separator.
    //  SN?-AA            SN95-AA to SN105-AA   Sequence of numbers where the ending serial number has more numeric characters than the starting serial number.
    //                                      SN95-AA to SN105-AA will propagate a list as SN95-AA, SN96-AA, SN97-AA, SN98-AA, SN99-AA, SN100-AA, SN101-AA, SN102-AA, SN103-AA, SN104-AA, SN105-AA
    @SuppressWarnings( "empty-statement" )
    private List<String> getSerialWithPattern ( SerialNumberRangeRequestDTO requestDTO, Session session ) {
        List<String> serials = new ArrayList<>();
        String prefix;
        String suffix;
        String midstr;
        int s;
        int e = 0;
        boolean intRange = false;
        String snPattern = requestDTO.getSerialPattern();
        String startingSn = requestDTO.getStartingSerial();
        String endingSn = requestDTO.getEndingSerial();
        Integer quantity = requestDTO.getQuantity();

        if ( !isNullorEmpty( startingSn ) && !serialPatternMatch( snPattern, startingSn ) ) {
            isSuccessful = false;
            messageCode = 2;
            errMessage = "Starting Serial does not match pattern. ";
            return serials;
        }

        if ( !isNullorEmpty( endingSn ) && !serialPatternMatch( snPattern, endingSn ) ) {
            isSuccessful = false;
            messageCode = 3;
            errMessage = "Ending Serial does not match pattern. ";
            return serials;
        }

        if ( !isNullorEmpty( startingSn ) && isNullorEmpty( endingSn ) && quantity <= 0 ) {
            // Only Stargin SN and pattern passed, return the SN
            serials.add( startingSn );
        } else if ( isNullorEmpty( startingSn ) && !isNullorEmpty( endingSn ) ) {
            // Only Ending SN and pattern passed, ignore qty and return the SN
            serials.add( endingSn );
        } else {
            // We need to remove pattern prefix & suffix, and increment remainder
            //  To do this we need to:
            //   - find the 1st and last instance of pattern variables,
            //   - remove the prefix & suffix from the starting serial
            //   - increment the remaining value
            //   - add prefix & suffix back to the range of SN's
            //   - compare # returned to ensure we found the correct quantity
//            System.out.println(" Search: " + snPattern);

            Triple<String, String, String> snPatternAndSns = insertDates(snPattern, startingSn, endingSn, dateUtils.getCurrentUTCDate());
            snPattern = snPatternAndSns.getLeft();
            startingSn = snPatternAndSns.getMiddle();
            endingSn = snPatternAndSns.getRight();

            // need to deal with the ? pattern, which means a range of numbers.. ie. ? = 1 to 999 etc
            // if found we can exclude other items. using variable length numbers makes the rest of the pattern options useless
            s = snPattern.indexOf( "?" );
            if ( s > -1 ) {
                e = ( startingSn.length() - snPattern.length() ) + ( s + 1 ); // SN could be longer than pattern, need the offset
                intRange = true;
            } else {
                Matcher matcher = Pattern.compile( "[\\^#]" ).matcher( snPattern );
                while ( matcher.find() ) {
                    s = ( s > -1 ) ? Integer.min( s, matcher.start() ) : matcher.start();
                    e = Integer.max( s, matcher.end() );
                }
            }

            prefix = startingSn.substring( 0, s );
            suffix = startingSn.substring( e, startingSn.length() );
            midstr = startingSn.substring( s, e );

            serials = getSerialNumbers( midstr, endingSn, quantity, prefix, suffix, intRange, requestDTO, session );

            String lastSn = serials.get( serials.size() - 1 );
            if ( !isNullorEmpty( endingSn ) && !lastSn.equals( endingSn ) ) {
                serials.clear();
                isSuccessful = false;
                messageCode = 1;
                messageText = lastSn;
                errMessage = "Ending Serial Number does not match expected value of " + lastSn;
            }
        }

        return serials;
    }

    public List<String> checkSpecialCharacters( Pattern specialPat, List<String> serials ) {
        List<String> rejects = new ArrayList<>();
        for ( String sn : serials ) {
            Matcher m = specialPat.matcher( sn );
            if ( m.find() ) {
                rejects.add(sn);
            }
        }
        return rejects;
    }

    private List<String> getSerialNumbers ( String startingSn, String endingSn, Integer quantity, String prefix, String suffix, boolean useIntRange, SerialNumberRangeRequestDTO requestDTO, Session session ) {
        logger.debug(String.format("Start 'getSerialNumbers' - StartingSn : %s, EndingSn : %s, Quantity : %d", startingSn, endingSn, quantity));
        List<String> response = new ArrayList<>();
        String nextSn = startingSn;
        String thisSn = "";
        int i;
        Integer startingQuantity = quantity;
        boolean endingSnReached = false;
        boolean maxTriesReached = false;
        boolean quantityReached = false;
        List<String> duplicateSerials = new ArrayList<>();

        while (!quantityReached && !endingSnReached && !maxTriesReached) {
            if (quantity > 0) {
                for (i = 0; i < quantity; i++) {
                    thisSn = prefix + nextSn + suffix;
                    response.add(thisSn);
                    nextSn = increment(nextSn, useIntRange);
                    if (thisSn.equals(endingSn)) {
                        endingSnReached = true;
                        break;
                    }
                }
            } else if (!"".equals(endingSn)) {
                for (i = 0; i < 1000; i++) {  // Sanity check so we don't go into an infinite loop if ending SN will never match due to a pattern issue
                    thisSn = prefix + nextSn + suffix;
                    response.add(thisSn);
                    nextSn = increment(nextSn, useIntRange);
                    if (thisSn.equals(endingSn)) {
                        endingSnReached = true;
                        break;
                    }
                }
                maxTriesReached = true;
            } else {
                maxTriesReached = true;
            }

            if (session != null  && "G".equals(requestDTO.getModuleType())) {
                duplicateSerials.clear();
                List<String> duplicateSerialTemp = gSerialAssignDAO.checkForDuplicateSerials( session, response, requestDTO.getSnUniqueOrSnPn(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit() );
                duplicateSerials.addAll(duplicateSerialTemp);
                if (requestDTO.isRemoveStarting() && response.size() > 1) {
                    response.subList(1, response.size()).removeAll(duplicateSerials);
                } else {
                    response.removeAll(duplicateSerials);
                }
            }
            if (startingQuantity > 0) {
                if (response.size() == startingQuantity) {
                    quantityReached = true;
                } else if (response.size() < startingQuantity) {
                    quantity = startingQuantity - response.size();
                }
            }
        }
        logger.debug(String.format("Generated serial numbers : %s, Quantity : %d", response, response.size()));
        return response;
    }

    private String increment ( String number, boolean useIntRange ) {
        if ( useIntRange ) {
            // should be safe to cast as int, we've already verified from pattern that it's a number
            int s = Integer.parseInt( number );
            return Integer.toString( s + 1 );
        } else {
            char[] cars = number.toUpperCase().toCharArray();
            OUTER:
            for ( int i = cars.length - 1; i >= 0; i-- ) {
                switch ( cars[i] ) {
                    case 'Z':
                        cars[i] = 'A';
                        break;
                    case '9':
                        cars[i] = '0';
                        break;
                    default:
                        if ( Character.isLetterOrDigit( cars[i] ) ) {
                            cars[i]++;
                            break OUTER;
                        }
                        break;
                }
            }
            return String.valueOf( cars );
        }
    }

    public Triple<String, String, String> insertDates(String snPattern, String startingSn, String endingSn, Date now) {
        StringBuilder sbSnPattern = new StringBuilder();
        StringBuilder sbStartingSn = new StringBuilder();
        StringBuilder sbEndingSn = !isNull(endingSn) ? new StringBuilder() : null;
        int index;
        while((index = snPattern.indexOf("\\")) != -1) {
            if (index > startingSn.length() || (!isNull(endingSn) && index > endingSn.length())) {
                break;
            }
            sbSnPattern.append(snPattern.substring(0, index));
            sbStartingSn.append(startingSn.substring(0, index));
            snPattern = snPattern.substring(index);
            startingSn = startingSn.substring(index);
            if(!isNull(endingSn)) {
                sbEndingSn.append(endingSn.substring(0, index));
                endingSn = endingSn.substring(index);
            }
            boolean found = false;
            if(snPattern.length() >= 5 && "\\YYYY".equals(snPattern.substring(0, 5))) {
                DateFormat df = new SimpleDateFormat("yyyy");
                String year = df.format(now);
                sbSnPattern.append(year);
                sbStartingSn.append(year);
                snPattern = snPattern.substring(5);
                startingSn = startingSn.substring(4);
                if(!isNull(endingSn)) {
                    sbEndingSn.append(year);
                    endingSn = endingSn.substring(4);
                }
                found = true;
            }
            if(!found && snPattern.length() >= 3) {
                if("\\YY".equals(snPattern.substring(0, 3))) {
                    DateFormat df = new SimpleDateFormat("yy");
                    String year = df.format(now);
                    sbSnPattern.append(year);
                    sbStartingSn.append(year);
                    snPattern = snPattern.substring(3);
                    startingSn = startingSn.substring(2);
                    if(!isNull(endingSn)) {
                        sbEndingSn.append(year);
                        endingSn = endingSn.substring(2);
                    }
                    found = true;
                } else if("\\MM".equals(snPattern.substring(0, 3))) {
                    DateFormat df = new SimpleDateFormat("MM");
                    String month = df.format(now);
                    sbSnPattern.append(month);
                    sbStartingSn.append(month);
                    snPattern = snPattern.substring(3);
                    startingSn = startingSn.substring(2);
                    if(!isNull(endingSn)) {
                        sbEndingSn.append(month);
                        endingSn = endingSn.substring(2);
                    }
                    found = true;
                }
            }
            if(!found) {
                sbSnPattern.append("\\");
                sbStartingSn.append("\\");
                snPattern = snPattern.substring(1);
                startingSn = startingSn.substring(1);
                if(!isNull(endingSn)) {
                    sbEndingSn.append("\\");
                    endingSn = endingSn.substring(1);
                }
            }
        }
        sbSnPattern.append(snPattern);
        sbStartingSn.append(startingSn);
        if(!isNull(endingSn)) {
            sbEndingSn.append(endingSn);
        }
        return new ImmutableTriple<String, String, String>(sbSnPattern.toString(), sbStartingSn.toString(), !isNull(sbEndingSn) ? sbEndingSn.toString() : null);
    }

    public void processAutoAssignSerialNumber(StgWorkOrder workOrder, GItemMaster itemMaster, InterfaceAgentLogDTO interfaceAgentLogDTO, GBusinessUnit buObject, SnSetup snSetup) throws Exception {
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        if(!isNullorEmpty(buObject.getParentBu())) {
            buList.add(buObject.getParentBu());
        }
        List<GWorkOrderType> typeList = stgWorkOrderDAO.getWorkOrderType(workOrder.getWorkOrderType(), buList);
        GWorkOrderType workOrderType = null;
        if (!(typeList.isEmpty() || typeList.get(0) == null)) {
            workOrderType = typeList.get(0);
        }
        if (!isNullorEmpty(workOrder.getPartNumber())) {
            autoAssignSerialToWorkOrder(interfaceAgentLogDTO.getAgentInfo(), workOrder, snSetup, itemMaster,
                    buObject, interfaceAgentLogDTO.getLogId(), interfaceAgentLogDTO.getLogs(), workOrderType);
        }
    }


}
