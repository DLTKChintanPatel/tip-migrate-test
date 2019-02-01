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

}
