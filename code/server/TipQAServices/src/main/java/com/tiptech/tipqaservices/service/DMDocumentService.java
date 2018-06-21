/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.DmChildDocs;
import com.tiptech.tipqadatamodel.domain.DmChildDocsHist;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.DmTypeHist;
import com.tiptech.tipqadatamodel.dto.DMDocumentQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.DMLowerLevelDocumentResponseDTO;
import com.tiptech.tipqadatamodel.dto.DmDocumentResultDTO;
import com.tiptech.tipqadatamodel.dto.DmTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.dmPwAdminResponseDTO;
import com.tiptech.tipqadatamodel.dto.DMTypeResponseDTO;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyNodeView;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyTreeView;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyViewRequestDTO;
import com.tiptech.tipqadatamodel.dto.DocumentFamilyViewResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.lang.reflect.InvocationTargetException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Anand
 */

@Service(value = "DMDocumentService")
@Scope("singleton")
public class DMDocumentService {
    
    final static Logger logger = LogManager.getLogger(SupplierMasterService.class);
    
    @Autowired
    DMDocumentDAO dmDocumentDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private SecurityDAO securityDAO;
    
    @Autowired
    private DMTypeDAO dmTypeDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    public List<DmDocumentResultDTO> getDmDocumentList(DMDocumentQueryRequestDTO req) throws Exception {
        
        Map<String, List<String>> allowDenyMap = userInfo.getAllowDenyMap();
            if(isNull(allowDenyMap)){
                throw new IllegalArgumentException(DebugUtility.objToString(allowDenyMap, Map.class));
            }
            List<String> dmTypes = allowDenyMap.get("DMTypesView");
        DmPwadmin dmPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), req.getBusinessUnit(), DmPwadmin.class);    
        List<DmDocumentResultDTO> responseList = null;
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        responseList = dmDocumentDAO.getDmDocumentQueryList(req , businessUnitList, dmTypes, dmPwAdmin);

        return responseList;
    }
    
    public dmPwAdminResponseDTO getPwadmin(pwAdminRequestDTO request) throws Exception{
        DmPwadmin dmPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), DmPwadmin.class);
        dmPwAdminResponseDTO response = new dmPwAdminResponseDTO();
        response.setDmPwadmin(dmPwAdmin);
        return response;
    }
    
    public DMTypeResponseDTO getDmType(DmTypeRequestDTO request) throws Exception{
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        DmTypeHist dmType = dmTypeDAO.getDmType(businessUnitList, request.getTypeRev(), request.getDmType());
        DMTypeResponseDTO response = new DMTypeResponseDTO();
        response.setDmType(dmType);
        return response;
    }
    
    public DocumentFamilyViewResponseDTO getDocumentFamilyView(DocumentFamilyViewRequestDTO req) throws IllegalAccessException, InvocationTargetException{
        DocumentFamilyViewResponseDTO response = new DocumentFamilyViewResponseDTO();
        
        //Get a parent level dm document
        DmDocument upperLevel = dmDocumentDAO.getupperLevelDocument(req.getBusinessUnit(), req.getDmsn());       
       
        DocumentFamilyViewResponseDTO tempResponse = documentFamilyViews(upperLevel);
        
        //setting parent record for tree view with parentId of 0(top node)
        List<DocumentFamilyTreeView> tempTree = tempResponse.getDocumentFamilyTreeView();
        DocumentFamilyTreeView parentTree = new DocumentFamilyTreeView();
        BeanUtils.copyProperties(parentTree, upperLevel);
        parentTree.setKeyId(upperLevel.getDmsn());
        parentTree.setParentId(0L);
        //parentTree.setIndenturedData();
        tempTree.add(parentTree);
        tempResponse.setDocumentFamilyTreeView(tempTree);
        
        response = tempResponse;

        return response;
    }
    
    public DocumentFamilyViewResponseDTO documentFamilyViews(DmDocument req) throws IllegalAccessException, InvocationTargetException{
        DocumentFamilyViewResponseDTO response = new DocumentFamilyViewResponseDTO();
        
        //DocumentFamilyNodeView responseChart = new DocumentFamilyNodeView();
       // DocumentFamilyNodeView childChart = new DocumentFamilyNodeView();
        List<DocumentFamilyNodeView> chartChildren = new ArrayList<>();
        
        List<DocumentFamilyTreeView> responseTree = new ArrayList<>();
        
        //Get ChildUseGroup number 
        DmChildDocs dMChildDocs = dmDocumentDAO.getDMChildUseGroup(req.getBusinessUnit(), req.getDmsn(), req.getDocRev());   
        if(dMChildDocs != null){
             List<DMLowerLevelDocumentResponseDTO> lowerList = dmDocumentDAO.getDMLowerLevelDocuments(req.getBusinessUnit(), req.getDmsn(), userInfo.getLoginId(), dMChildDocs.getChildUseGroup());
        for(DMLowerLevelDocumentResponseDTO lowerList1: lowerList){
            DmDocument upperLevel = dmDocumentDAO.getupperLevelDocument(lowerList1.getBusinessUnit(), lowerList1.getChildDmsn());    
            DocumentFamilyNodeView tempChart = new DocumentFamilyNodeView();  
            DocumentFamilyTreeView tempTree = new DocumentFamilyTreeView();
            
            BeanUtils.copyProperties(tempTree, upperLevel);
            tempTree.setParentId(req.getDmsn());
            
            //tempChart.setDescription(traceableConfigurationChartStgGen(lowerList1.getLlSerialNumber(), lowerList1.getLlPartNumber(),lowerList1.getPartDesc(),null,tempChart.getNcCount(),tempChart.getIpCount(),tempChart.getRiCount(),tempChart.getTiCount(),null));
            
            //Get ChildUseGroup number 
           // DmChildDocs dMChildDoc = dmDocumentDAO.getDMChildUseGroup(upperLevel.getBusinessUnit(), upperLevel.getDmsn(), upperLevel.getDocRev());   
            //Get Child's Lower List
            //List<DMLowerLevelDocumentResponseDTO> childLowerList = dmDocumentDAO.getDMLowerLevelDocuments(upperLevel.getBusinessUnit(), upperLevel.getDmsn(), userInfo.getLoginId(), dMChildDoc.getChildUseGroup());
           // for(DMLowerLevelDocumentResponseDTO child: childLowerList){
                //Get a parent level dm document
            //    DmDocument upperLevel1 = dmDocumentDAO.getupperLevelDocument(child.getBusinessUnit(), child.getDmsn()); 
                if(upperLevel != null){
                DocumentFamilyViewResponseDTO responseTemp = new DocumentFamilyViewResponseDTO();

                
                responseTemp = documentFamilyViews(upperLevel);
               // childChart = responseTemp.getDocumentFamilyNodeView();
                //chartChildren.add(childChart);
                BeanUtils.copyProperties(tempTree, upperLevel);
                tempTree.setKeyId(upperLevel.getDmsn());
                //tempTree.setIndenturedData();
                responseTree.add(tempTree);
                responseTree.addAll(responseTemp.getDocumentFamilyTreeView());
                
                }else{
                    chartChildren.add(tempChart);

                    //Dev Extreme required a keyId to keep from matching with upperlevel ulsn turn negative
                    tempTree.setKeyId((upperLevel.getDmsn()*-1));
                    //tempTree.setIndenturedData();
                    responseTree.add(tempTree);
                }    
            }
        }     
        
        //responseChart.setDescription(traceableConfigurationChartStgGen(req.getUlSerialNumber(),req.getUlPartNumber(),null, req.getUlOperation(),responseChart.getNcCount(),responseChart.getIpCount(),responseChart.getRiCount(),responseChart.getTiCount(),req.getWorkOrder()));
        //responseChart.setChildren(chartChildren);
        
        response.setDocumentFamilyTreeView(responseTree);
      
        //response.setDocumentFamilyNodeView(responseChart);
        
        return response;
    }
   
}
