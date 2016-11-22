//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.VersionInfoResponse;
import com.tiptech.tipqadatamodel.util.VersionInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class VersionInfoService {
    
    @Autowired
    VersionInfo versionInfo;
    
    public VersionInfoResponse getVersionInfo(){
        return null; //placeholder
    }
}
