//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceListDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.dto.NcSQMListDTO;
import com.tiptech.tipqadatamodel.dto.NonconformanceListDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.NcSQMListResponseDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListResponseDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "NonconformanceListService")
@Scope("singleton")
public class NonconformanceListService {
    
    @Autowired
    private NonconformanceListDAO nonconformanceListDAO;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    BusinessUnitService businessUnitService;
    
    @Autowired
    NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    @Autowired
    private QueryService queryService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UtilService utilService;
    
    public NonconformanceListResponseDTO getNonconformanceList(NonconformanceListRequestDTO request) throws Exception{      
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, NonconformanceListRequestDTO.class));
        }
        String atRework = request.getAtRework();
        String businessUnit = request.getBusinessUnit();
        List<String> businessUnits = null;
        String orderNum = request.getOrderNum();
        String operation = request.getOperation();
        String stepOrder = request.getStepOrder();
        String subStepOrder = request.getSubStepOrder();
        String partNum = request.getPartNum();
        List<String> serialsList = request.getSerialsList();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if (businessUnit != null) {
            businessUnits = businessUnitService.getBusinessUnitList(businessUnit);
        }
        
        if ("".equals(orderNum)) orderNum = null;
        if ("".equals(operation)) operation = null;
        if ("".equals(stepOrder)) stepOrder = null;
        if ("".equals(subStepOrder)) subStepOrder = null;
        if ("".equals(partNum)) partNum = null;
        if (serialsList != null){
            if (serialsList.isEmpty()) serialsList = null;
        }        
        //Convert serialsList to string format expected by DAO:
        String serials = "";
        if (serialsList != null){    
            for (int i=0; i<serialsList.size(); i++){
                if (i<serialsList.size()-1){
                    serials = serials+"'"+serialsList.get(i)+"', ";
                } else {
                    serials = serials+"'"+serialsList.get(i)+"'";
                }
            }
        } else {
            serials = null;
        }
        NonconformanceListResponseDTO response = new NonconformanceListResponseDTO();
//        response.setNonconformanceList(nonconformanceListDAO.getNonconformanceList(atRework, businessUnit, masterBusinessUnit, serials, orderNum, operation, stepOrder, subStepOrder, partNum));
        List<NonconformanceListDTO> nonconformanceTempList = nonconformanceListDAO.getNonconformanceList(atRework, businessUnits, serials, orderNum, operation, stepOrder, subStepOrder, partNum);
        List<NonconformanceListDTO> nonconformanceList = new ArrayList();
        for(NonconformanceListDTO nonconformanceItem: nonconformanceTempList){
            if (!exportLicenseSvc.exportRestricted(nonconformanceItem.getNcPn(), "", false)) {
                nonconformanceList.add(nonconformanceItem);
            }
        }
        response.setNonconformanceList(nonconformanceList); 
        return response;
    }
    //mwi 6/6/2016 #31965 - returns a list of open (have not been closed or voided) nonconformances
    public NonconformanceListResponseDTO getOpenNcData(NonconformanceListRequestDTO request) throws Exception{   
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, NonconformanceListRequestDTO.class));
        }
        Long ipsn = request.getIpsn();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String orderNum = request.getOrderNum();
        String serialNumber = request.getSerialNumber();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(orderNum)) orderNum = null;
        NonconformanceListResponseDTO response = new NonconformanceListResponseDTO();
        response.setNonconformanceList(nonconformanceListDAO.getOpenNcData(businessUnit, masterBusinessUnit, orderNum, serialNumber));
        return response;
    }
    
   private NcSQMListResponseDTO queryList(QueryOptionsDTO qOptions, Boolean ignoreSupplierRestriction) throws Exception {
        NcSQMListResponseDTO response = new NcSQMListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypesToView = allowDenyMap.get("NCTypesView");
        List<String> ncTypesToEdit = allowDenyMap.get("NCTypesEdit");
        List<NcSQMListDTO> tempNcRecords = nonconformanceListDAO.getListNc(userInfo.getSuppliers(), userInfo.getBusinessUnit(), businessUnitList, ncTypesToView, qOptions);
        List<String> suppliers = new ArrayList<String>(); 
        if (ignoreSupplierRestriction == null || !ignoreSupplierRestriction) {
            suppliers = userInfo.getSuppliers();
        }
        
        List<NcSQMListDTO> ncRecordsWithCauseCode = new ArrayList<>();
        List<NcSQMListDTO> ncRecords = new ArrayList<>();

        //Filtering with export license
        for(NcSQMListDTO ncRecord : tempNcRecords){
            if(!exportLicenseSvc.exportRestricted(ncRecord.getNcPartNumber(), "", Boolean.TRUE)){
                ncRecordsWithCauseCode.add(ncRecord);
            }
        }
       
        //Filter those which doesn't have cause code
        if(ignoreSupplierRestriction != null && ignoreSupplierRestriction){
            ncRecords = ncRecordsWithCauseCode;
        }
        else{
            for(NcSQMListDTO ncRecord : ncRecordsWithCauseCode){
                boolean hasSite = utilService.hasSupplierSiteCodeAccess(ncRecord.getNcSupplier(), ncRecord.getSiteCode());
                NcTypeHist ncType = ncTypeDAO.getNcTypeHistRecord(ncRecord.getNcType(), ncRecord.getNcTypeRev(), businessUnitList);
                if("T".equalsIgnoreCase(ncType.getAllowPortalViewWoCause()) || userInfo.getLoginId().equals(ncRecord.getNcWhoResp())){
                    if ( hasSite ) {
                        ncRecords.add(ncRecord);
                    }
                }else{
                    boolean hasCauseCode = false; 
                    List<NclineD> nclinesD =  nonconformanceDAO.getNclinesD(ncRecord.getNcsn(), userInfo.getBusinessUnit());
                    if(!isNull(nclinesD)){        
                        for(int i=0; i<nclinesD.size() && !hasCauseCode; i++){
                            hasCauseCode = hasCauseCode? hasCauseCode : !StringHelper.isNullorEmpty(nclinesD.get(i).getCauseCode());
                        }
                    }
                    if(!hasCauseCode){
                        List<NclineC> nclinesC =  nonconformanceDAO.getNclinesCaCo(ncRecord.getNcsn(), userInfo.getBusinessUnit());
                        if(!isNull(nclinesC)){        
                            for(int i=0; i<nclinesC.size() && !hasCauseCode; i++){
                                hasCauseCode = hasCauseCode? hasCauseCode : !StringHelper.isNullorEmpty(nclinesC.get(i).getCaCode());
                            }
                        }
                    }
                    if(!hasCauseCode){
                        List<Ncline> nclines =  nonconformanceDAO.getNclines(ncRecord.getNcsn(), userInfo.getBusinessUnit());
                        if(!isNull(nclines)){        
                            for(int i=0; i<nclines.size() && !hasCauseCode; i++){
                                hasCauseCode = hasCauseCode? hasCauseCode : !StringHelper.isNullorEmpty(nclines.get(i).getCauseCode());
                            }
                        }
                    }
                    if ( hasCauseCode && hasSite ) {
                        ncRecords.add(ncRecord);
                    }
                }

            }
        }

        HashMap<String, String> ncTypesAvailableToViewOnly = new HashMap<>();

        //NcTypes which are available to view and/or edit
        for(String key: ncTypesToView){
            ncTypesAvailableToViewOnly.put(key, key);    //Key and value both are same
        }

        //Keep NcTypes which are available to view only(not available for edit)
        for(String key: ncTypesToEdit){
            ncTypesAvailableToViewOnly.remove(key);    //Key and value both are same
        }

        //Mark flag in read only CAs.
        for(NcSQMListDTO ncRecord : ncRecords){
            if (ncTypesAvailableToViewOnly.containsKey(ncRecord.getNcType())) {
                ncRecord.setIsNcViewOnly(Boolean.TRUE); 
            }else{
                ncRecord.setIsNcViewOnly(Boolean.FALSE);
            }
        }
       
        //Set Pwadmin object for CA in response
        NcPwadmin ncPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), NcPwadmin.class);
        response.setNcPwadmin(ncPwAdmin);
        response.setNcList(ncRecords); 
        return response;
    }
    
    public NcSQMListResponseDTO queryListNc(QueryRequestDTO request) throws Exception {
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        return queryList(qOptions, request.getIgnoreSupplierRestriction());
    }
    
    // TODO Remove
    public NcSQMListResponseDTO getListNc() throws Exception {
        QueryOptionsDTO qOptions = new QueryOptionsDTO();
        return queryList(qOptions, false);
    }
}
