//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceTaskDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class NonconformanceTaskService {

    @Autowired
    private NonconformanceTaskDAO nonconformanceTaskDAO;
    
    @Autowired
    private UserDAO userDAO;
}
