package com.tiptech.tipqaweb.config;

import com.tiptech.tipqadatamodel.util.StringHelper;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.cache.Cache;
import org.springframework.cache.concurrent.ConcurrentMapCache;
import org.springframework.core.convert.converter.Converter;

public class RelayStateResolver implements Converter<HttpServletRequest, String> {

    @Override
    public String convert(HttpServletRequest source) {
        if(StringHelper.isNullorEmpty(source.getParameter("relayState"))) {
            return source.getParameter("moduleId");
        }
        return source.getParameter("relayState");
    }


    // ... your custom implementation
}