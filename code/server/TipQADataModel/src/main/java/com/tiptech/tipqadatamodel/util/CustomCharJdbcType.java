package com.tiptech.tipqadatamodel.util;

import org.hibernate.type.descriptor.java.JavaType;
import org.hibernate.type.descriptor.jdbc.CharJdbcType;
import org.hibernate.type.spi.TypeConfiguration;
public class CustomCharJdbcType extends CharJdbcType {

    @Override
    public <T> JavaType<T> getJdbcRecommendedJavaTypeMapping(Integer length, Integer scale, TypeConfiguration typeConfiguration) {
        return typeConfiguration.getJavaTypeRegistry().getDescriptor(String.class);
    }

}