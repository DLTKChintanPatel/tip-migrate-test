package com.tiptech.tipqadatamodel.util;

import org.hibernate.type.descriptor.java.JavaType;
import org.hibernate.type.descriptor.jdbc.IntegerJdbcType;
import org.hibernate.type.spi.TypeConfiguration;

import java.math.BigDecimal;

public class CustomIntegerJdbcType extends IntegerJdbcType {

    @Override
    public <T> JavaType<T> getJdbcRecommendedJavaTypeMapping(Integer length, Integer scale, TypeConfiguration typeConfiguration) {
        return typeConfiguration.getJavaTypeRegistry().getDescriptor(BigDecimal.class);
    }
}
