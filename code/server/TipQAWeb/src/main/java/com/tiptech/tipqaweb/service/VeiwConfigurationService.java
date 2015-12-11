//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ViewConfigurationDAO;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqaweb.dto.ViewConfigurationRequestDTO;
import com.tiptech.tipqaweb.dto.ViewConfigurationResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class VeiwConfigurationService {

    @Autowired
    private ViewConfigurationDAO viewConfigurationDAO;
    
    @Autowired
    private ItemDAO itemDAO;
    
    public ViewConfigurationResponseDTO viewConfiguration(ViewConfigurationRequestDTO request) throws Exception{
        String businessUnit = request.getBusinessUnit();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        SnSetup snSetup = itemDAO.getSnSetup(null);
        String snUniqueOrSnPn = snSetup.getSnUniqueOrSnPn();
        String substWorkOrder = snSetup.getSubstWorkOrder();
        String showAllNcViewConfig = snSetup.getShowAllNcViewConfig();
        
        return null;
    }
}
