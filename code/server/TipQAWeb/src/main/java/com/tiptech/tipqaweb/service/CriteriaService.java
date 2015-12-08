//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.CriteriaDAO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class CriteriaService {
    
    @Autowired 
    private CriteriaDAO criteriaDAO;
}
