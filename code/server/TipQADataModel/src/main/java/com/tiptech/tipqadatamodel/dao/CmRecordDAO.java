// LINT_TAG A26EA70360C01FB226717612AFFA5C14C036FFB9E938B997926C5D1AB052AEA4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmRecordHist;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository(value = "CmRecordDAO")
public class CmRecordDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(CmRecordDAO.class);

    public Boolean saveOrUpdate(CmRecord cmRecord) {
        List<Object> objectsToBeSaved = new ArrayList<>();
        objectsToBeSaved.add(cmRecord);
        CmRecordHist cmRecordHist = new CmRecordHist();
        PropertyHelper.copyProperties(cmRecord, cmRecordHist);
        objectsToBeSaved.add(cmRecordHist);
        return saveOrUpdateObjects(objectsToBeSaved);
    }
}
