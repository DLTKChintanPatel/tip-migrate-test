package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CaCategoryDAO;
import com.tiptech.tipqadatamodel.dao.CaLinkedDocumentsDAO;
import com.tiptech.tipqadatamodel.dao.CaTaskPlanDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.CalineCaCoDAO;
import com.tiptech.tipqadatamodel.dao.CalineClsDAO;
import com.tiptech.tipqadatamodel.dao.CalineDDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.GCaCodeDAO;
import com.tiptech.tipqadatamodel.dao.GCauseCodesDAO;
import com.tiptech.tipqadatamodel.dao.GProcessCodesDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.CaCategory;
import com.tiptech.tipqadatamodel.domain.CaLinkedDocuments;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CaType;
import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GDefectLocation;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.dto.CAListResultDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.PortalCorrectiveActionResponseDTO;
import com.tiptech.tipqaservices.dto.CaListRequestDTO;
import com.tiptech.tipqaservices.dto.CaListResponseDTO;
import com.tiptech.tipqaservices.dto.CaPartNumberResponseDTO;
import com.tiptech.tipqaservices.dto.CaPartNumbertRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionRequestDTO;
import com.tiptech.tipqaservices.dto.CorrectiveActionResponseDTO;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "CorrectiveActionService")
@Scope("singleton")
public class CorrectiveActionService {

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;
    
    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private  CaTaskPlanDAO  caTaskPlanDAO;
   
    @Autowired
    private CalineClsDAO calineClsDAO;
    
    @Autowired
    private  CalineCaCoDAO calineCaCoDAO;
   
    @Autowired
    private  CalineDDAO  calineDDAO;
    
    @Autowired
    private GCauseCodesDAO gCauseCodesDAO;
    
    @Autowired
    private  GCaCodeDAO  gCaCodeDAO;
    
    @Autowired
    private  CaLinkedDocumentsDAO  caLinkedDocumentsDAO;
   
    @Autowired
    private  GProcessCodesDAO  gProcessCodesDAO;
   
    @Autowired
    private DefectLocationDAO  defectLocationDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private CaCategoryDAO caCategoryDAO;
    
    @Autowired
    private  CaTypeDAO  caTypeDAO;
            
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
    public List<PortalCorrectiveActionResponseDTO> getPortalCorrectiveActionRecords(PortalRequestDTO dto) throws Exception {
//        String businessUnit = null, custNum = null, supplier = null, supplierSite = null, caWhoResp = null;
//        RecordStatus recordStatus = null;
//        businessUnit = dto.getBusinessUnit();
//        custNum = dto.getCustomer();
//        supplier = dto.getSupplier();
//        supplierSite = dto.getSiteCode();
//        caWhoResp = dto.getLoginId();
//        recordStatus = dto.getRecordStatus();
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> caTypes = allowDenyMap.get("CATypesView");
        
        
        List<Correct> receivingCorrectiveActions = correctiveActionDAO.getPortalCorrectiveActions(dto, caTypes);
        List<PortalCorrectiveActionResponseDTO> receivingCorrectiveActionResponseDTOList = new ArrayList(receivingCorrectiveActions.size());
        for (Correct correct : receivingCorrectiveActions) {
            if (!exportLicenseSvc.exportRestricted(correct.getCaPn(), "", true)) {
                PortalCorrectiveActionResponseDTO receivingCorrectiveActionResponseDTO = new PortalCorrectiveActionResponseDTO();
                BeanUtils.copyProperties(receivingCorrectiveActionResponseDTO, correct);
                receivingCorrectiveActionResponseDTOList.add(receivingCorrectiveActionResponseDTO);
            }    
        }
        return receivingCorrectiveActionResponseDTOList;
    }

    public CaListResponseDTO getCAList(CaListRequestDTO request) throws Exception{
        CaListResponseDTO response = new CaListResponseDTO();
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();// need to update the method.
        List<String> caTypesToView = allowDenyMap.get("");// Need to update
        List<String> caTypesToEdit = allowDenyMap.get("");// Need to update
        List<CAListResultDTO> tempList = correctiveActionDAO.getCAList(request.getSupplier(), request.getBusinessUnit(), caTypesToView);
        List<CAListResultDTO> resultList = new ArrayList<>();
   
          
//        HashMap<String, String> CATypesAvailableToViewOnly = new HashMap<>();
//        
//        //CATypes which are available to view and/or edit
//        for(String key: caTypesToView){
//            CATypesAvailableToViewOnly.put(key, key);    //Key and value both are same
//        }
//        
//        //Keep CATypes which are available to view only(not available for edit)
//        for(String key: caTypesToEdit){
//            CATypesAvailableToViewOnly.remove(key);    //Key and value both are same
//        }
//        for(CAListResultDTO caRecord : resultList){
//            if (CATypesAvailableToViewOnly.containsKey(caRecord.getCaType())) {
//                caRecord.setIsCAViewOnly(Boolean.TRUE); 
//            }else{
//                caRecord.setIsCAViewOnly(Boolean.FALSE);
//            }
//        }
        response.setCAResponseDTO(tempList); 
        
        return response;
    }
    
    public CorrectiveActionResponseDTO getCorrectiveAction(CorrectiveActionRequestDTO request)throws Exception {
        CorrectiveActionResponseDTO response = new CorrectiveActionResponseDTO();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());
        String parentBusinessUnit = gBusinessUnit.getParentBu();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        businessUnitList.add(parentBusinessUnit);
        List<Correct> caRecords = correctiveActionDAO.getCaRecords(request.getBusinessUnit(), request.getCasn());
        List<CaType> caTypes = caTypeDAO.getCaTypes(businessUnitList, request.getTypeRev());
        List<CaLinkedDocuments> caDocuments = caLinkedDocumentsDAO.getCaDocuments(request.getBusinessUnit(), request.getCasn());
       
        List<CaCategory> caCategory = caCategoryDAO.getCaCategories(businessUnitList);
        List<GProcessCodes> caProcessCodes = gProcessCodesDAO.getCaProcessCodes(businessUnitList);
        List<GDefectLocation> caDefectLocation = defectLocationDAO.getCaDefectLocation(businessUnitList);
        List<GCaCode> caCode = gCaCodeDAO.getCaCodeForCa(businessUnitList);
        List<GCauseCodes> caCauseCodes = gCauseCodesDAO.getCaCauseCodesForCa(businessUnitList);
        List<CalineD> calineD = calineDDAO.getCalineDForCa(request.getBusinessUnit(), request.getCasn());
        List<CalineCaCo> calineCaCo = calineCaCoDAO.getCalineCaCoForCa(request.getBusinessUnit(), request.getCasn());
        List<CaTaskPlan> caTaskPlan = caTaskPlanDAO.getCaTaskPlanForCa(request.getBusinessUnit(), request.getCasn());
        List<CalineCls> CaClosure = calineClsDAO.getCaClosureForCa(request.getBusinessUnit(), request.getCasn());
        
        response.setCaClosure(CaClosure);
        response.setCaTaskPlan(caTaskPlan);
        response.setCalineCaCo(calineCaCo);
        response.setCalineD(calineD);
        response.setCaCauseCodes(caCauseCodes);
        response.setCaCode(caCode);
        response.setCaDefectLocation(caDefectLocation);
        response.setCaProcessCodes(caProcessCodes);
        response.setCaCategories(caCategory);
       
        response.setCaDocuments(caDocuments);
        response.setCaTypes(caTypes);
        response.setCaResults(caRecords);
        return response;
    }
    
    public CaPartNumberResponseDTO getCaPartNumber (CaPartNumbertRequestDTO request)throws Exception {
        CaPartNumberResponseDTO response = new CaPartNumberResponseDTO();
        GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnit(request.getBusinessUnit());
        String parentBusinessUnit = gBusinessUnit.getParentBu();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(request.getBusinessUnit());
        businessUnitList.add(parentBusinessUnit);
        
         List<GItemMaster> caParts = itemDAO.getCaParts(businessUnitList, request.getPartNumber());
         
         response.setCaParts(caParts);
        return response;
    }
}
