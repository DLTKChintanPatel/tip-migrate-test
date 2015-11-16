package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;

public class BaseDAO {
    
    private Long getNext(String tableName, String businessUnit, String fieldId) {
        NextIdGenerator nextIdGenerator = NextIdGeneratorFactory.getNextIdGenerator(tableName, businessUnit, fieldId);
        Long nextId = nextIdGenerator.getNext();
        return nextId;
    }
}
