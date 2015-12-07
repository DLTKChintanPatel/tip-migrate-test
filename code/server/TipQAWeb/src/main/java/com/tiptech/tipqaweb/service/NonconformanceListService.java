//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceListDAO;
import com.tiptech.tipqaweb.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceListResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class NonconformanceListService {
    
    @Autowired
    private NonconformanceListDAO nonconformanceListDAO;
    
    public NonconformanceListResponseDTO getNonconformanceList(NonconformanceListRequestDTO request) throws Exception{      
        return null;
    }
}
