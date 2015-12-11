//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.dto.NcLineDTO;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqaweb.dto.DefectDTO;
import com.tiptech.tipqaweb.dto.NonconformanceRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceResponseDTO;
import com.tiptech.tipqaweb.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.apache.commons.beanutils.BeanUtils;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class NonconformanceService {
  
    @Autowired
    private NonconformanceDAO nonconformanceDAO;
    
    @Autowired
    private NcTypeDAO ncTypeDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private MemosDAO memosDAO;
    
    //lgh - 12/3/2015: Portal nonconformance request is different than a standard nonconformance request in both the query and returned data.
    // please implement a new service method for standard nonconformances.
    public List<PortalNonconformanceResponseDTO> getPortalNonconformances(PortalRequestDTO aPortalRequest) throws Exception{          
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
        List<String> ncTypes = allowDenyMap.get("NCTypesView");

        return nonconformanceDAO.getPortalNonconformances(aPortalRequest, ncTypes);
    }
    
    public NonconformanceResponseDTO getNonconformanceDTO(NonconformanceRequestDTO aRequest) throws Exception {
        boolean isNew = (aRequest.getNcsn() == 0);
        
        NonconformanceResponseDTO ncResponse = new NonconformanceResponseDTO();
        BeanUtils.copyProperties(ncResponse, aRequest);
        
        NcType ncType = ncTypeDAO.getNcType(aRequest.getNcType(), aRequest.getNcTypeRev(), aRequest.getBusinessUnit());
        
        if (isNew) {
            ncResponse.setNcStatus("NEW");
            ncResponse.setRevision(0);
            
            ncResponse.setSeralized(aRequest.getTraceableElements().size() > 0);
            if (ncResponse.isSeralized()) {
                ncResponse.setQtyNc(aRequest.getTraceableElements().size());
            }
            
            ncResponse.setLotControlled(false);
            ncResponse.setSummary(getNcSummary(aRequest));
            
            //setup and save nonconfomance record
        } else {
            //lock and update record?
        }
        
        
        return ncResponse;
    }
    
    
    private void createNC() {
        
    }
    
    private void getNC() {
        
    }
    
    private String getNcSummary(NonconformanceRequestDTO aRequest) {
        return "W/O: " + aRequest.getOrderNum() 
                + "  Operation: " + aRequest.getOperationCode() 
                + "  Step Order: " + aRequest.getStepOrder() 
                + "  Part Number: " + aRequest.getPartNumber();
    }
    
    private List<NcLineDTO> getNcLines(List<DefectDTO> defects, boolean isAutoFillSummary, String aSummary) {
        List<NcLineDTO> nclines = new ArrayList();
        String ncLetter = "";
        
        for (DefectDTO defect: defects) {
            NcLineDTO ncline = new NcLineDTO();
            String tempDescription = "";
            ncLetter = StringHelper.IncRevLetter(ncLetter);
            
            ncline.setDefectCode(defect.getDefectCode());
            
            if (ncLetter.equals("A") && isAutoFillSummary && !aSummary.isEmpty()) {
                tempDescription = aSummary + "/n/n";  
            }
            
            if (!defect.getInstructions().isEmpty()) {
                tempDescription += defect.getInstructions() + "/n/n";
            }
            
            if (!defect.getRemarks().isEmpty()) {
                tempDescription += defect.getRemarks() + "/n/n";
            }
            
            if (!defect.getMeasurementText().isEmpty()) {
                tempDescription += defect.getMeasurementText();
            }

            ncline.setDescription(tempDescription);
            ncline.setDescriptionMTSN(memosDAO.updateMemo("NC", tempDescription, userInfo.getBusinessUnit(), 0));
            
            ncline.setBusinessUnit(userInfo.getBusinessUnit());
            ncline.setNcLetter(ncLetter);
            ncline.setDefectQty(defect.getFailQty());
            nclines.add(ncline);
        }

        return nclines;
    }
    
    
}