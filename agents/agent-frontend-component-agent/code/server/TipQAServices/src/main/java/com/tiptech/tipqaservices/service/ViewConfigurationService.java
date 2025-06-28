// LINT_TAG BDB6BEF4797F757DFD8845F3CB5560AF8C4A7E059B327A512541700E79FE0525
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ViewConfigurationDAO;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqaservices.dto.ViewConfigurationRequestDTO;
import com.tiptech.tipqaservices.dto.ViewConfigurationResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ViewConfigurationService")
@Scope("singleton")
public class ViewConfigurationService {

    @Autowired
    private ViewConfigurationDAO viewConfigurationDAO;
    
    @Autowired
    private ItemDAO itemDAO;
    
    public ViewConfigurationResponseDTO viewConfiguration(ViewConfigurationRequestDTO request) throws Exception{
        String businessUnit = request.getBusinessUnit();
        String partNumber = request.getPartNumber();
        String serialNumber = request.getSerialNumber();
        String workOrder = request.getWorkOrder();
        Boolean isSerialised = request.getIsSerialised();
        String ulLotCode = request.getUlLotCode();
        
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) {
            businessUnit = null;
        }
        if ("".equals(partNumber)) {
            partNumber = null;
        }
        if ("".equals(serialNumber)) {
            serialNumber = null;
        }
        if ("".equals(workOrder)) {
            workOrder = null;
        }
        Boolean includeNCs = request.getIncludeNCs();
        SnSetup snSetup = itemDAO.getSnSetup(businessUnit);
        String snUniqueOrSnPn = snSetup.getSnUniqueOrSnPn();
        String substWorkOrder = snSetup.getSubstWorkOrder();
        String showAllNcViewConfig = snSetup.getShowAllNcViewConfig();
        Boolean showAllNC;
        if ("T".equals(showAllNcViewConfig)){
            showAllNC = true;
        } else {
            showAllNC = false;
        }
        ViewConfigurationResponseDTO response = new ViewConfigurationResponseDTO();
//        response.setViewConfigurationList(viewConfigurationDAO.getViewConfig(businessUnit, partNumber, serialNumber, workOrder, substWorkOrder, snUniqueOrSnPn, showAllNC, includeNCs));
        response.setViewConfigurationList(viewConfigurationDAO.getViewConfig(businessUnit, partNumber, serialNumber, workOrder, substWorkOrder, snUniqueOrSnPn, showAllNC, includeNCs, ulLotCode, isSerialised));
        
        return response;
    }
}
