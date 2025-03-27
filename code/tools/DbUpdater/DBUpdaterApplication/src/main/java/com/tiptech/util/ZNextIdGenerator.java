package com.tiptech.util;

import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.NextIdGenerator;
import com.tiptech.tipqadatamodel.util.NextIdGeneratorFactory;
import org.hibernate.StatelessSession;

public class ZNextIdGenerator {
    public ZNextId getNext(StatelessSession statelessSession, String tableName, String businessUnit, String fieldId) {
        return getNext(statelessSession, tableName, businessUnit, fieldId, 1);
    }

    public synchronized ZNextId getNext(StatelessSession statelessSession, String tableName, String businessUnit, String fieldId, long increment) {
        NextIdGenerator nextIdGenerator = new NextIdGeneratorFactory().getNextIdGenerator(tableName, businessUnit, fieldId);
        return nextIdGenerator.getNext(statelessSession, increment);
    }
}
