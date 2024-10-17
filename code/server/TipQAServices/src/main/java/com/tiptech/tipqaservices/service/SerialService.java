// LINT_TAG 9BD4F7CA68BC3608B5F978DC7062D316282AA87244C7294DE8148BAEFA30EEC5
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CustomerDAO;
import com.tiptech.tipqadatamodel.dao.DispositionCodesDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDispositionManagerDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.SerialDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCustomerParts;
import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.IpTransact;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.dto.GSerialAssignDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.UidDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.GSerialAssignListResponseDTO;
import com.tiptech.tipqaservices.dto.SerialAssignRequestDTO;
import com.tiptech.tipqaservices.dto.SerialDispositionRequestDTO;
import com.tiptech.tipqaservices.dto.SerialListResponseDTO;
import com.tiptech.tipqaservices.dto.RiTransactInfoForActionRDTO;
import com.tiptech.tipqaservices.dto.updateGSerialAssignRequestDTO;
import com.tiptech.tipqaservices.dto.updateGSerialAssignResponse;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static java.util.Objects.isNull;

@Service( value = "SerialService" )
@Scope( "singleton" )
@Transactional
public class SerialService {

    final static Logger logger = LogManager.getLogger( SerialService.class );

    final static String GS = "~d029";  // "\035"
    final static String RS = "~d030";  // "\036"
    final static String EOT = "~d004"; // "\004"
    final static String START = "[)>";
    final static String TYPE = "06";
    final static String PARTDI = "1P";
    final static String SERIALDI = "S";
    final static Pattern RAWPAT = Pattern.compile( "^\\[\\)>(?:" + RS + "|)06(?:" + GS + "|)(?:17V|12V|7L)(.+)" + GS + "1P(.+)" + GS + "S(.+)" + RS + EOT );        
    final static Pattern AGENCYPAT = Pattern.compile( "^(?:\\[\\)>06|)(.+)" );
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private CustomerDAO customerDAO;

    @Autowired
    private DispositionCodesDAO dispositionCodesDAO;

    @Autowired
    private InspectionDAO inspectionDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private NonconformanceDispositionManagerDAO nonconformanceDispositionManagerDAO;

    @Autowired
    private RiTransactDAO riTransactDAO;

    @Autowired
    private SerialDAO serialDAO;

    @Autowired
    private ShopFloorService shopFloorService;

    @Autowired
    private SnSetupDAO snSetupDAO;

    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private MemoService memoService;

    @Autowired
    private SessionFactory sessionFactory;
    
    public SerialListResponseDTO serialDispositionValidation ( SerialDispositionRequestDTO req ) throws Exception {
        String busUnit = req.getBusinessUnit();
        if ( StringUtils.isEmpty( busUnit ) ) {
            busUnit = userInfo.getBusinessUnit();
        }
        SerialListResponseDTO response = serialDispositionValidation( req.getPartNumber(), busUnit, req.getSerialList(), false );
        return response;
    }

    public SerialListResponseDTO serialDispositionValidation ( String partNumber, String busUnit, List<String> serialList, boolean isFromInterface ) throws Exception {
        return serialDispositionValidation(sessionFactory.getCurrentSession(), partNumber, busUnit, serialList, isFromInterface);
    }

    public SerialListResponseDTO serialDispositionValidation (Session session, String partNumber, String busUnit, List<String> serialList, boolean isFromInterface ) throws Exception {
        List<String> buList = businessUnitService.getBusinessUnitList( session, busUnit );
        List<String> result = serialDispositionValidation( session, partNumber, buList, serialList, isFromInterface );
        SerialListResponseDTO response = new SerialListResponseDTO();
        response.setSerialList( result );
        return response;
    }

    // returns a list of failed validation serial numbers
    public List<String> serialDispositionValidation ( String partNumber, List<String> buList, List<String> serialList, boolean isFromInterface ) throws Exception {
        return serialDispositionValidation(sessionFactory.getCurrentSession(), partNumber, buList, serialList, isFromInterface);
    }

    // returns a list of failed validation serial numbers
    public List<String> serialDispositionValidation ( Session session, String partNumber, List<String> buList, List<String> serialList, boolean isFromInterface ) throws Exception {
        List<String> response = new ArrayList();

        // get Item Master for part to know how to proceed
        GItemMaster master = itemDAO.getItemMaster( partNumber, buList, session );
        
        if(isNull(master)) {
            return response;
        }

        boolean allPartFilter =  "S".equals( master.getSerialNumberUniqueness());
        List<RiTransactInfoForActionRDTO> infoListOfR = new ArrayList<>();
        // get disposition codes
        List<String> mrpList = new ArrayList<>();
        mrpList.add( "S" );
        mrpList.add( "D" );
        mrpList.add( "R" );
        List<GDispCodes> dispCodes = dispositionCodesDAO.getDispositionCodeList( session, buList, mrpList );
        List<String> dCodes = new ArrayList<>();
        if ( dispCodes != null ) {
            for ( GDispCodes item : dispCodes ) {
                dCodes.add( item.getDisCode() );
            }
        }

        // get scrap op code
        SnSetupDTO snSetup = snSetupDAO.getSnSetup( session, buList.get( 0 ) );
        String scrapOpCode = snSetup.getDfltScrapOpCode();
        if ( scrapOpCode == null ) {
            // if somehow not set, try default
            scrapOpCode = "SCRAP";
        }

        // prep work done, time to iterate the sn list
        for ( int i = 0; i < serialList.size(); i++ ) {
            String serialNum = serialList.get( i );

            if (isFromInterface) {
                long cnt = serialDAO.getStgSerialAssignCount(session, buList, partNumber, serialNum, scrapOpCode, allPartFilter);
                if (cnt > 0) {
                    response.add(serialNum);
                    continue;
                }
            }
            //
            SnTransCurr stc = serialDAO.getSnTransCurr( session, buList, partNumber, serialNum , allPartFilter);
            if ( stc != null && scrapOpCode.equals( stc.getLastOperation() ) ) {
                response.add( serialNum );
                continue;
            }
            //
            NclineD nd = nonconformanceDispositionManagerDAO.getLastNclineD( session, buList, partNumber, serialNum , allPartFilter);
            if ( nd != null ) {
                String disp = nd.getDisposition();
                if ( dCodes.contains( disp ) ) {
                    response.add( serialNum );
                    continue;
                }
            }
            //
            IpTransact it = inspectionDAO.getLastIpTransact( session, buList, partNumber, serialNum, allPartFilter );
            if ( it != null && "S".equals( it.getMrpStatus() ) ) {
                response.add(serialNum);
                continue;
            }
            //
            RiTransact rt = riTransactDAO.getLastRiTransact( session, buList, partNumber, serialNum, allPartFilter );
            if ( rt != null ) {
                String rtAction = rt.getAction();
                if ( "S".equals( rtAction ) || "D".equals( rtAction ) ){
                    response.add( serialNum );
                    continue;
                } else if("R".equals( rtAction ) ) {
                    RiTransactInfoForActionRDTO info = new RiTransactInfoForActionRDTO();
                    info.setSerialNum(serialNum);
                    info.setSiteCode(rt.getSiteCode());
                    info.setSupplierSn(rt.getSupplierSn());
                    infoListOfR.add(info);
                }
            }

        }

        for ( RiTransactInfoForActionRDTO item : infoListOfR ) {
            String serialNum = item.getSerialNum();
            String siteCode = item.getSiteCode();
            String supplierSn = item.getSupplierSn();
            List<RiTransact> numberOfCompletedRiRecord = riTransactDAO.countCompletedRiRecordForSerialNumber( session, buList, partNumber, serialNum, siteCode, supplierSn, allPartFilter );
            if ( numberOfCompletedRiRecord.size() <= 0 ) {
                response.add(serialNum);
            }
        }

        return response;
    }

    public updateGSerialAssignResponse updateGSerialAssign ( updateGSerialAssignRequestDTO req ) throws IllegalAccessException, InvocationTargetException, Exception {
        updateGSerialAssignResponse response = new updateGSerialAssignResponse();

        GSerialAssign serialAssign = req.getgSerialAssign();

        if ( req.isMemoEdited() == true ) {
            long mtsn = memoService.saveMemo( "SN", serialAssign.getBusinessUnit(), req.getMemoText(), serialAssign.getCustSnMtsn() );
            serialAssign.setCustSnMtsn( mtsn );
        }

        serialAssign.setRevision( ( req.getgSerialAssign().getRevision() + 1 ) );
        Date now = dateUtils.getCurrentUTCDate();
        serialAssign.setDateModified( now );
        serialAssign.setWhoModified(userInfo.getLoginId());
        
        gSerialAssignDAO.updateGSerialAssign( serialAssign );

        response.setSerialAssign( serialAssign );
        return response;
    }

    public Pattern getRegexFromCommaString ( String cs ) {
        if ( org.apache.commons.lang3.StringUtils.isEmpty( cs ) ) {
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

    public Pattern getSerialDisallowedRegex ( String businessUnit ) {
        if ( businessUnit == null ) {
            businessUnit = userInfo.getBusinessUnit();
        }
        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit( businessUnit );
        if ( bu != null && "T".equals( bu.getActivateSnSpecialChars() ) ) {
            String sc = bu.getSpecialCharacters();
            if ( org.apache.commons.lang3.StringUtils.isNotEmpty( sc ) ) {
                Pattern pat = getRegexFromCommaString( sc );
                logger.debug( "getSerialDisallowRegex :" + pat.pattern() + ":" );
                return pat;
            } else {
                return null;
            }
        } else {
            return null;
        }
    }
    
    private String getEntDI( String agencyCode ) {
        String entDI;
        switch ( agencyCode ) {
            case "D":
                entDI = "17V";
                break;
            case "UN":
                entDI = "12V";
                break;
            case "LD":
                entDI = "7L";
                break;
            default:
                entDI = null;
                break;
        }
        return entDI;
    }

    public UidDTO buildUid ( String agencyCode, String enterpriseId, String partNumber, String serialNumber ) {
        UidDTO response = new UidDTO();

        String entDI = getEntDI( agencyCode );
        if ( StringUtils.isEmpty( entDI ) ) {
                return response;
        }

        StringBuffer storedUid = new StringBuffer();
        StringBuffer rawUid = new StringBuffer();
        StringBuffer concatUid = new StringBuffer();

        storedUid.append( START );
        storedUid.append( TYPE );
        storedUid.append( entDI );
        storedUid.append(enterpriseId );
        storedUid.append( PARTDI );
        storedUid.append( partNumber );
        storedUid.append( SERIALDI );
        storedUid.append( serialNumber );

        rawUid.append( START );
        rawUid.append( RS );
        rawUid.append( TYPE );
        rawUid.append( GS );
        rawUid.append( entDI );
        rawUid.append(enterpriseId );
        rawUid.append( GS );
        rawUid.append( PARTDI );
        rawUid.append( partNumber );
        rawUid.append( GS );
        rawUid.append( SERIALDI );
        rawUid.append( serialNumber );
        rawUid.append( RS );
        rawUid.append( EOT );

        concatUid.append(agencyCode );
        concatUid.append(enterpriseId );
        concatUid.append( partNumber );
        concatUid.append( serialNumber );

        response.setStoredUid( storedUid.toString() );
        response.setRawUid( rawUid.toString() );
        response.setConcatenatedUid( concatUid.toString() );

        return response;
    }
    
    public Map<String,String> deconstructUid( UidDTO uDto ) {
        Map<String,String> response = new HashMap<>();
        
        String concatUid = uDto.getConcatenatedUid();
        String rawUid = uDto.getRawUid();
        
        Matcher am = AGENCYPAT.matcher( concatUid );
        if ( am.find() ) {
            concatUid = am.group(1);
        }
        String agencyCode;
        if ( concatUid.startsWith( "D") ) {
            agencyCode = "D";
        } else {
            agencyCode = concatUid.substring( 0, 2 );
        }
        response.put( "agencyCode", agencyCode );
        
        Matcher m = RAWPAT.matcher( rawUid );
        
        String enterpriseId = null;
        String partNumber = null;
        String serialNumber = null;
        if ( m.find() ) {
            enterpriseId = m.group(1);
            partNumber = m.group(2);
            serialNumber = m.group(3);
        }
        System.out.println( "enterpriseId: " + enterpriseId );
        System.out.println( "partNumber: " + partNumber );
        System.out.println( "serialNumber: " + serialNumber );
        
        response.put( "enterpriseId", enterpriseId );
        response.put( "partNumber", partNumber );
        response.put( "serialNumber", serialNumber );
        
        return response;
    }
    
    public GSerialAssignListResponseDTO assignCustomerSerial (WorkOrderRequestDTO req ) throws Exception {
        GSerialAssignListResponseDTO response = new GSerialAssignListResponseDTO();
        
        String busUnit = req.getBusinessUnit();
        if(StringUtils.isEmpty(busUnit)) {
            busUnit = userInfo.getBusinessUnit();
        }
        
        GWorkOrders wo = workOrderDAO.getGWorkOrder(req.getWorkOrder(), busUnit);
        if(wo == null) {
            response.setMessage("WORK_ORDER_NOT_FOUND");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if(StringUtils.isEmpty(wo.getCustomerId())) {
            response.setMessage("WORK_ORDER_NO_CUSTOMER");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        if(StringUtils.isEmpty(wo.getPartNumber())) {
            response.setMessage("WORK_ORDER_NO_PART");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        GCustomerParts cp = customerDAO.getCustomerPartRel(wo.getCustomerId(), wo.getPartNumber(), busUnit);
        if(cp == null || !"R".equals(cp.getAutoGenSerialNumber())) {
            response.setMessage("CUSTOMER_SERIAL_NUMBER_CANNOT_BE_ASSIGNED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        List<GSerialAssign> alist = gSerialAssignDAO.getGSerialAssignRecords(req.getWorkOrder(), busUnit);
        if(alist.isEmpty()) {
            response.setMessage("CUSTOMER_SERIAL_NUMBER_CANNOT_BE_ASSIGNED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        List<GSerialAssignDTO> gsaList = new ArrayList<>();
        for(GSerialAssign gsa : alist) {
            if(StringUtils.isNotEmpty(gsa.getCustSerialNumber())) {
                continue;
            }
            GSerialAssignDTO dto = new GSerialAssignDTO();
            PropertyHelper.copyProperties(gsa, dto);
            dto.setSerialNum(gsa.getSerialnum());
            gsaList.add(dto);
        }
        if(gsaList.isEmpty()) {
            response.setMessage("CUSTOMER_SERIAL_NUMBER_CANNOT_BE_ASSIGNED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        
        SerialAssignRequestDTO newreq = new SerialAssignRequestDTO();
        newreq.setBusinessUnit(busUnit);
        newreq.setCustomerNumber(wo.getCustomerId());
        newreq.setPartNumber(wo.getPartNumber());
        newreq.setGSerialAssign(gsaList);
        boolean res = shopFloorService.autoAssignCustSerialNumbers(newreq);
        
        if(!res) {
            response.setMessage("CUSTOMER_SERIAL_NUMBER_FAIL_BE_ASSIGNED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        
        alist = gSerialAssignDAO.getGSerialAssignRecords(req.getWorkOrder(), busUnit);
        response.setgSerialAssignList(alist);
        
        return response;
    }
}
