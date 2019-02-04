// LINT_TAG 4A7E64E0574DF7DDC0357EC390607E2E21BA0736DF7DDA3DBE0FA3A7A1C9FCB8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import java.util.List;
import org.springframework.stereotype.Service;

/**
 *
 * @author CSD5597
 */
@Service(value = "NativeQueryService")
public interface NativeQueryService {

    List forCustomQuerysFilter(boolean isTrueOrFalse, String filterParam, List<Object[]> resultList);
    
    void forCustomQuerysFilter(boolean isTrueOrFalse, String filterParam, List<Object[]> resultList, Integer targetElementIndex);


}
