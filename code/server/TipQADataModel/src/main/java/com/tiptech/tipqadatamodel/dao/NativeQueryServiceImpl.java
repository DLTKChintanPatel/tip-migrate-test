// LINT_TAG BCA7875A7610853C8AFDABA0BF3B5F83087B1BB6E3FAFF7215B4605284E3883B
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
