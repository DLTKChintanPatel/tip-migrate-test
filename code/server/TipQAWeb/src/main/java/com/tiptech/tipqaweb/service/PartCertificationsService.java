/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.PartCertificationsDAO;
import com.tiptech.tipqadatamodel.dto.PartCertificationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartCertificationsResponseDTO;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author lgh
 */

@Service
@Scope("singleton")
public class PartCertificationsService {
    @Autowired
    private PartCertificationsDAO partCertificationsDAO;
    
    public List<PartCertificationsResponseDTO> getPartCertifications(PartCertificationsRequestDTO aRequest) {
        return partCertificationsDAO.getPartCertifications(aRequest);
    }
    
}
