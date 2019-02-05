// LINT_TAG CE08E21F11934F00F79DA7BFD97796F3EACB82AEA8AAC556A2D88636E7623F0D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.springframework.stereotype.Service;

/**
 *
 * @author CSD5597
 */
@Service(value = "NativeQueryServiceImpl")
public class NativeQueryServiceImpl implements NativeQueryService {

    @Override
    public List forCustomQuerysFilter(boolean isTrueOrFalse, String filterParam, List<Object[]> resultList) {

        List<Object[]> returnResultList = new ArrayList<Object[]>();
        for (Object[] element : resultList) {
            List list = Arrays.asList(element);
            if (list.contains(filterParam)) {
                returnResultList.add(element);
            }
        }
        return returnResultList;

    }

    @Override
    public void forCustomQuerysFilter(boolean isTrueOrFalse, String filterParam, List<Object[]> resultList, Integer targetElementIndex) {

        resultList.removeIf(element -> isTrueOrFalse && filterParam.equals((String) element[targetElementIndex]));
        
    }
    
}
