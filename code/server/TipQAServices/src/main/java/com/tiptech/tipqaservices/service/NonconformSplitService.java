// LINT_TAG 44B645F2214BFD532D6600CDEDD94C9C04FF0F24E2AE21E020AE46EBABEB6F7E
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.NcCustomData;
import com.tiptech.tipqadatamodel.domain.NcDispManager;
import com.tiptech.tipqadatamodel.domain.NcSerialCreate;
import com.tiptech.tipqadatamodel.domain.NcSerialDisp;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.NclineC;
import com.tiptech.tipqadatamodel.domain.NclineD;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.NonconformSplitLetterRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformSplitTraceRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceDTO;
import com.tiptech.tipqaservices.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaservices.dto.TraceableElementDTO;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Service(value = "NonconformSplitService")
@Scope("singleton")

public class NonconformSplitService {

    final static Logger logger = LogManager.getLogger(NonconformSplitService.class);
    final static String upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UtilDAO utilDAO;

    private class HoldStructure {

        protected Nonconform ncRec;
        protected List<NcSerialMaster> serialMasterList;
        protected List<NcSerialCreate> serialCreateList;
        protected List<NcSerialDisp> serialDispList;
        protected List<Ncline> nclineList;
        protected List<NclineD> nclinesDList;
        protected List<NclineC> nclinesCList;
        protected List<NcCustomData> customDataList;

        public HoldStructure() {
        }
    }

    private BigDecimal getTotal(List<BigDecimal> list) {
        BigDecimal total = BigDecimal.ZERO;
        for(BigDecimal dec : list) {
            if(dec != null) {
                total = total.add(dec);
            }
        }
        return total;
    }

    private BigDecimal getTotalQty(List<TraceableElementDTO> splitList) {
        BigDecimal total = BigDecimal.ZERO;
        for(TraceableElementDTO elem : splitList) {
            total = total.add(elem.getQuantity());
        }
        return total;
    }

    private String getPaddedNcsn(long aNcsn) {
        String ncsn = String.valueOf(aNcsn);

        String paddedNcsn = "00000000".substring(ncsn.length()) + ncsn;

        return paddedNcsn;
    }

    private String getLetterFromIndex(int idx) {
        return upper.substring(idx, idx + 1);
    }

    private Map<String, List> buildLetters(List<NcSerialCreate> curCreates) {
        Map<String, List> curLetters = new HashMap<>();
        for(int j = 0; j < curCreates.size(); j++) {
            long sn = curCreates.get(j).getNcTransactSn();
            String let = curCreates.get(j).getNcLetter();
            List<Long> list = curLetters.get(let);
            if(list == null) {
                list = new ArrayList<>();
                curLetters.put(let, list);
            }
            list.add(sn);
        }
        return curLetters;
    }

    private Map<String, List> buildDispLetters(List<NcSerialDisp> dlist) {
        Map<String, List> curLetters = new HashMap<>();
        for(int j = 0; j < dlist.size(); j++) {
            long sn = dlist.get(j).getNcTransactSn();
            String let = dlist.get(j).getNcLetter();
            long line = dlist.get(j).getLineNumber();
            String key = let + getPaddedNcsn(line);
            List<Long> list = curLetters.get(key);
            if(list == null) {
                list = new ArrayList<>();
                curLetters.put(key, list);
            }
            list.add(sn);
        }
        return curLetters;
    }

    private Ncline getLetterLine(List<Ncline> lineList, String letter) {
        Ncline result = null;
        if(letter == null || lineList == null || lineList.isEmpty()) {
            return result;
        }
        for(Ncline line : lineList) {
            if(letter.equals(line.getNcLetter())) {
                result = line;
                break;
            }
        }
        return result;
    }

    private NclineC getLetterLineC(List<NclineC> lineList, String letter) {
        NclineC result = null;
        if(letter == null || lineList == null || lineList.isEmpty()) {
            return result;
        }
        for(NclineC line : lineList) {
            if(letter.equals(line.getNcLetter())) {
                result = line;
                break;
            }
        }
        return result;
    }

//    private NclineD getLetterLineD(List<NclineD> lineList, String key) {
//        String letter = key.substring(0, 1);
//        String numStr = StringHelper.extractEndingNumber(key);
//        long lineNum = Long.getLong(numStr);
//        return getLetterLineD(lineList, letter, lineNum);
//    }

    private NclineD getLetterLineD(List<NclineD> lineList, String letter, long lineNum) {
        NclineD result = null;
        if(letter == null || lineList == null || lineList.isEmpty()) {
            return result;
        }
        for(NclineD line : lineList) {
            if(letter.equals(line.getNcLetter()) && lineNum == line.getLineNumber()) {
                result = line;
                break;
            }
        }
        return result;
    }

    private NcSerialCreate getSerialCreate(List<NcSerialCreate> myList, long transactSn) {
        NcSerialCreate result = null;
        if(transactSn == 0 || myList == null || myList.isEmpty()) {
            return result;
        }
        for(NcSerialCreate sc : myList) {
            if(transactSn == sc.getNcTransactSn()) {
                result = sc;
                break;
            }
        }
        return result;
    }

    @Transactional
    public NonconformanceGetRequestDTO splitTraceable(NonconformSplitTraceRequestDTO req) throws Exception {
        NonconformanceGetRequestDTO response = null;
        List<TraceableElementDTO> splitList = req.getSplitList();
        String busUnit = req.getBusinessUnit();

        Session session = sessionFactory.getCurrentSession();

        Nonconform ncOrig = nonconformanceDAO.getNonconformance(session, req.getNcsn(), busUnit);
        if(ncOrig == null) {
            throw new IllegalArgumentException("NCSN Not Found");
        }
        List<NcCustomData> cdList = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncIdentification", null, 0);

        List<HoldStructure> ncNew = new ArrayList<>();

        // copy ncsn. How many times?
        int numCopies = 1;
        boolean singleNC = "T".equals(req.getSplitToSingle());
        if(!singleNC) {
            numCopies = splitList.size();
        }

        Set<String> excludeSet = PropertyHelper.getNullPropertyNamesSet(ncOrig);
        excludeSet.add("ncsn");
        excludeSet.add("ncnumber");
        excludeSet.add("ncQtyNc");
        excludeSet.add("splitFromNc");
        String[] exclude = new String[excludeSet.size()];
        exclude = excludeSet.toArray(exclude);

        String[] cdExclude = {"ncCustomDataPk", "ncsn", "ncLetter", "ncLine", "revision"};

        for(int i = 0; i < numCopies; i++) {
            Nonconform nc = new Nonconform();
            copyProperties(ncOrig, nc, exclude);
            //nc.setSplitFromNc(ncOrig.getNcnumber());
            // compute ncQtyNc
            if(numCopies > 1) {
                nc.setNcQtyNc(splitList.get(i).getQuantity());
            } else {
                nc.setNcQtyNc(getTotalQty(splitList));
            }
            nonconformanceDAO.writeNonconformance(session, nc, true);

            HoldStructure hs = new HoldStructure();
            hs.ncRec = nc;
            ncNew.add(hs);

            //copy custom data
            for(NcCustomData cd : cdList) {
                NcCustomData newCd = new NcCustomData();
                copyProperties(cd, newCd, cdExclude);
                newCd.setNcsn(nc.getNcsn());
                newCd.setRevision(1);
                nonconformanceDAO.saveNcCustomData(session, newCd);
                List<NcCustomData> ncCdList = hs.customDataList;
                if(ncCdList == null) {
                    ncCdList = new ArrayList<>();
                    hs.customDataList = ncCdList;
                }
                ncCdList.add(newCd);
            }
        }

        // build serialMasters, letters, serialCreates, serialDisps
        Map<Long, Long> oldNewSm = new HashMap<>();
        String[] smexclude = {"ncsn", "ncTransactSn"};

        // each of the split traceable items will go to one place, either individual nonconform, or combined to a single nonconform
        for(int i = 0; i < splitList.size(); i++) {
            NcSerialMaster origSm = nonconformanceDAO.getNcSerialMaster(session, splitList.get(i).getTransactSn(), busUnit);
            NcSerialMaster newSm = new NcSerialMaster();
            copyProperties(origSm, newSm, smexclude);
            List<NcSerialMaster> smList = null;
            if(numCopies > 1) {
                newSm.setNcsn(ncNew.get(i).ncRec.getNcsn());
                smList = ncNew.get(i).serialMasterList;
                if(smList == null) {
                    smList = new ArrayList<NcSerialMaster>();
                    ncNew.get(i).serialMasterList = smList;
                }
            } else {
                newSm.setNcsn(ncNew.get(0).ncRec.getNcsn());
                smList = ncNew.get(0).serialMasterList;
                if(smList == null) {
                    smList = new ArrayList<NcSerialMaster>();
                    ncNew.get(0).serialMasterList = smList;
                }
            }
            nonconformanceDAO.writeNcSerialMaster(session, newSm, true);
            smList.add(newSm);
            oldNewSm.put(origSm.getNcTransactSn(), newSm.getNcTransactSn());
        }

        // which letters do we create/copy?
        // this gets the current nonconforms NcSerialCreate records, and build a letter structure from it
        List<NcSerialCreate> curCreates = nonconformanceDAO.getNcSerialCreates(session, req.getNcsn(), busUnit);
        Map<String, List> curCreateLetters = buildLetters(curCreates);

        List<NcSerialDisp> curDisps = nonconformanceDAO.getNcSerialDispList(session, req.getNcsn(), busUnit);
        Map<String, List> curDispLetters = buildDispLetters(curDisps);

        // letList will have the sorted letters of the current nonconform
        List<String> letList = new ArrayList<>();
        letList.addAll(curCreateLetters.keySet());
        Collections.sort(letList);

        // go across current list and figure out which letters have items moving to new nonconforms, this will give us a
        // newLetters list which only has those items moving, so also only having the letters needed.
        Map<String, List> newLetters = new HashMap<>();
        // iterating the current letters
        for(String let : letList) {
            List<Long> curList = curCreateLetters.get(let);
            // we are going to iterate the list of serial masters that are moving
            for(Long key : oldNewSm.keySet()) {
                if(curList.contains(key)) {
                    // if found add the letter and the ncTransactSn to the new list
                    List<Long> newLetList = newLetters.get(let);
                    if(newLetList == null) {
                        newLetList = new ArrayList<Long>();
                        newLetters.put(let, newLetList);
                    }
                    newLetList.add(key);
                }
            }
        }

        // moveLetList will have the sorted letters that are moving over
        List<String> moveLetList = new ArrayList<>();
        moveLetList.addAll(newLetters.keySet());
        Collections.sort(moveLetList);

        // dispKeyList will have the sorted keys (letter lineNum) from curDispLetters
        List<String> dispKeyList = new ArrayList<>();
        dispKeyList.addAll(curDispLetters.keySet());
        Collections.sort(dispKeyList);

        // newDispLetters will have those disposition serials that are moving
        Map<String, List> newDispLetters = new HashMap<>();

        for(String key : dispKeyList) {
            List<Long> curList = curDispLetters.get(key);
            for(Long old : oldNewSm.keySet()) {
                if(curList.contains(old)) {
                    List<Long> newLetList = newDispLetters.get(key);
                    if(newLetList == null) {
                        newLetList = new ArrayList<Long>();
                        newLetters.put(key, newLetList);
                    }
                    newLetList.add(old);
                }
            }
        }
        // find out who will be empty
        for(String key : dispKeyList) {
            List<Long> curTrans = curDispLetters.get(key);
            List<Long> moveTrans = newDispLetters.get(key);
            for(Long move : moveTrans) {
                curTrans.remove(move);
            }
        }

        List<String> moveDispList = new ArrayList<>();
        moveDispList.addAll(newDispLetters.keySet());
        Collections.sort(moveDispList);
        //

        // get NCLINE records for current nonconform
        List<Ncline> curLines = nonconformanceDAO.getNclines(session, req.getNcsn(), busUnit);
        List<NclineC> curCLines = nonconformanceDAO.getNclinesCaCo(session, req.getNcsn(), busUnit);
        List<NclineD> curDLines = nonconformanceDAO.getNclinesD(session, req.getNcsn(), busUnit);

        String[] lexclude = {"ncLetter", "ncLinePk", "ncsn", "revision", "lineQty", "defectQty"};
        String[] lcexclude = {"ncLetter", "ncLineCPk", "ncsn", "revision"};
        String[] ldexclude = {"ncLetter", "nclineDPk", "ncsn", "revision"};
        String[] mexclude = {"ncLetter", "ncDispManagerPk", "ncsn", "lineNumber"}; 
        for(HoldStructure rec : ncNew) {
            List<Long> smTransSnList = rec.serialMasterList.stream().map(sm -> sm.getNcTransactSn()).collect(Collectors.toList());
            int idx = -1;
            for(String let : moveLetList) {
                // check if -this- letter is moving for the current 'new' nonconform
                List<Long> thisLetterTransSnList = newLetters.get(let);
                List<Long> oldPresent = thisLetterTransSnList.stream().filter(o -> smTransSnList.contains(oldNewSm.get(o))).collect(Collectors.toList());
                if(oldPresent.isEmpty()) {
                    continue;
                }

                // it is, get me a copy of the ncline
                idx++;

                Ncline curLine = getLetterLine(curLines, let);
                NclineC curLineC = getLetterLineC(curCLines, let);

                List<NcCustomData> lineCdList = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncDiscrepancy", let, 0);

                Ncline newLine = new Ncline();
                copyProperties(curLine, newLine, lexclude);
                newLine.setNcsn(rec.ncRec.getNcsn());
                String newLetter = getLetterFromIndex(idx);
                newLine.setNcLetter(newLetter);
                newLine.setRevision(1);
                BigDecimal qty = getTotalQty(splitList.stream().filter(sm -> oldPresent.contains(sm.getTransactSn())).collect(Collectors.toList()));
                newLine.setLineQty(qty);
                newLine.setDefectQty(qty);
                nonconformanceDAO.writeNcLine(session, newLine, true);

                List<Ncline> newLineList = rec.nclineList;
                if(newLineList == null) {
                    newLineList = new ArrayList<Ncline>();
                    rec.nclineList = newLineList;
                }
                newLineList.add(newLine);

                // copy custom data for the line
                for(NcCustomData cd : lineCdList) {
                    NcCustomData newCd = new NcCustomData();
                    copyProperties(cd, newCd, cdExclude);
                    newCd.setNcsn(rec.ncRec.getNcsn());
                    newCd.setRevision(1);
                    newCd.setNcLetter(newLetter);
                    nonconformanceDAO.saveNcCustomData(session, newCd);
                }

                // Create new NcSerialCreate entries for this letter
                for(Long tsn : oldPresent) {
                    NcSerialCreate curSC = getSerialCreate(curCreates, tsn);

                    NcSerialCreate newSerialCreate = new NcSerialCreate();

                    newSerialCreate.setNcsn(rec.ncRec.getNcsn());
                    newSerialCreate.setNcLetter(newLetter);
                    newSerialCreate.setQuantity(curSC.getQuantity());
                    newSerialCreate.setBusinessUnit(busUnit);
                    newSerialCreate.setNcTransactSn(oldNewSm.get(tsn));

                    nonconformanceDAO.writeNcSerialCreate(session, newSerialCreate, true);
                    if(rec.serialCreateList == null) {
                        rec.serialCreateList = new ArrayList<NcSerialCreate>();
                    }
                    rec.serialCreateList.add(newSerialCreate);
                }

                // copy lineC if it exists
                if(curLineC != null) {
                    NclineC newLineC = new NclineC();
                    copyProperties(curLineC, newLineC, lcexclude);
                    newLineC.setNcsn(rec.ncRec.getNcsn());
                    newLineC.setNcLetter(newLetter);
                    newLineC.setRevision(1);

                    List<NclineC> newLineCList = rec.nclinesCList;
                    if(newLineCList == null) {
                        newLineCList = new ArrayList<NclineC>();
                        rec.nclinesCList = newLineCList;
                    }
                    newLineCList.add(newLineC);

                    List<NcCustomData> lineCdListC = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncCauseCorrectiveAction", let, 0);
                    for(NcCustomData cd : lineCdListC) {
                        NcCustomData newCd = new NcCustomData();
                        copyProperties(cd, newCd, cdExclude);
                        newCd.setNcsn(rec.ncRec.getNcsn());
                        newCd.setRevision(1);
                        newCd.setNcLetter(newLetter);
                        nonconformanceDAO.saveNcCustomData(session, newCd);
                    }
                }

                // Deal with NclineD
                List<String> lineDmoveList = moveDispList.stream().filter(c -> c.startsWith(let)).collect(Collectors.toList());
                long didx = 0;
                for(String key : lineDmoveList) {
                    String dlet = key.substring(0, 1);
                    String dnumStr = StringHelper.extractEndingNumber(key);
                    long dlineNum = Long.getLong(dnumStr);
                    NclineD curLineD = getLetterLineD(curDLines, dlet, dlineNum);
                    if(curLineD != null) {
                        didx++;
                        
                        NclineD newLineD = new NclineD();
                        copyProperties(curLineD, newLineD, ldexclude);
                        newLineD.setNcsn(rec.ncRec.getNcsn());
                        newLineD.setNcLetter(newLetter);
                        newLineD.setRevision(1);
                        newLineD.setLineNumber(didx);

                        List<Long> transList = newDispLetters.get(key);
                        // create new serialDisp entries
                        List<BigDecimal> decList = new ArrayList<>();
                        for(Long transSn : transList) {
                            // get current Session session, long ncsn, String letter, long transSn, String busUnit, long lineNum
                            NcSerialDisp oldT = nonconformanceDAO.getNcSerialDisp(session, req.getNcsn(), dlet, transSn, busUnit, dlineNum);

                            NcSerialDisp nd = new NcSerialDisp();
                            nd.setNcsn(rec.ncRec.getNcsn());
                            nd.setBusinessUnit(busUnit);
                            nd.setNcLetter(newLetter);
                            nd.setLineNumber(didx);
                            nd.setNcTransactSn(oldNewSm.get(transSn));
                            nd.setQuantity(oldT.getQuantity());
                            decList.add(oldT.getQuantity());

                            nonconformanceDAO.writeNcSerialDisp(session, nd);
                        }
                        newLineD.setLineQty(getTotal(decList));
                        
                        if(curDispLetters.get(key).isEmpty()) {
                            // we need to move the history over
                            newLineD.setRevision(curLineD.getRevision() + 1);
                        }

                        nonconformanceDAO.writeNclineD(session, newLineD);
                        
                        List<NcCustomData> lineCdListD = nonconformanceDAO.getNcCustomData(session, ncOrig.getNcsn(), busUnit, "ncDisposition", dlet, dlineNum);
                        for(NcCustomData cd : lineCdListD) {
                            NcCustomData newCd = new NcCustomData();
                            copyProperties(cd, newCd, cdExclude);
                            newCd.setNcsn(rec.ncRec.getNcsn());
                            newCd.setRevision(1);
                            newCd.setNcLetter(newLetter);
                            newCd.setNcLine(didx);
                            nonconformanceDAO.saveNcCustomData(session, newCd);
                        }
                        
                        if(curDispLetters.get(key).isEmpty()) {
                            // we need to move the history over
                            nonconformanceDAO.moveNclineDHist(session, busUnit, ncOrig.getNcsn(), rec.ncRec.getNcsn(), dlet, newLetter, dlineNum, didx);
                            nonconformanceDAO.deleteNclineD(session, curLineD);
                        }
                        
                        // do NC_DISP_MANAGER TODO
                        NcDispManager oldMgr = nonconformanceDAO.getNcDispManager(session, req.getNcsn(), dlet, dlineNum, busUnit);
                        NcDispManager newMgr = new NcDispManager();
                        copyProperties(oldMgr, newMgr, mexclude);
                        newMgr.setNcsn(rec.ncRec.getNcsn());
                        newMgr.setNcLetter(newLetter);
                        newMgr.setLineNumber(didx);
                        if(curDispLetters.get(key).isEmpty()) {
                            newMgr.setRevision(oldMgr.getRevision() + 1);
                        } else {
                            newMgr.setRevision(1L);
                        }
                        newMgr.setWhoModified(userInfo.getLoginId());
                        newMgr.setDateModified(utilDAO.getDBCurrentDate(session));
                        nonconformanceDAO.writeNcDispManager(session, newMgr);
                        if(curDispLetters.get(key).isEmpty()) {
                            nonconformanceDAO.moveNcDispManagerHist(session, busUnit, ncOrig.getNcsn(), rec.ncRec.getNcsn(), dlet, newLetter, dlineNum, didx);
                            nonconformanceDAO.deleteNcDispManager(session, oldMgr);
                        }
                    }
                }
            }
        }

        // Are there any letters that are going away?
        // curCreateLetters vs. newLetters
        for(String let : letList) {
            List<Long> curTrans = curCreateLetters.get(let);
            List<Long> moveTrans = newLetters.get(let);
            for(Long move : moveTrans) {
                curTrans.remove(move);
            }
            if(curTrans.isEmpty()) {
                // remove ncline for let
                Ncline curLine = getLetterLine(curLines, let);
                nonconformanceDAO.deleteNcline(session, curLine);
                // remove nclineC for let
                NclineC curLineC = getLetterLineC(curCLines, let);
                nonconformanceDAO.deleteNclineC(session, curLineC);
            }
        }
        
        //
        List<Long> removeTransSnList = splitList.stream().map(c -> c.getTransactSn()).collect(Collectors.toList());

        nonconformanceDAO.removeSerialItems(session, "NC_SERIAL_CREATE", ncOrig.getNcsn(), busUnit, removeTransSnList);
        nonconformanceDAO.removeSerialItems(session, "NC_SERIAL_DISP", ncOrig.getNcsn(), busUnit, removeTransSnList);
        session.flush();

        // fix up numbering in the Old NclineD's 
        curDLines = nonconformanceDAO.getNclinesD(session, req.getNcsn(), busUnit);
        String lastLetter = curDLines.get(0).getNcLetter();
        String curLetter;
        long lastNum = 0;
        long curNum;
        for(int i = 0; i < curDLines.size(); i++) {
            NclineD current = curDLines.get(i);
            curLetter = current.getNcLetter();
            if(!curLetter.equals(lastLetter)) {
                lastNum = 0;
                lastLetter = curLetter;
            }
            curNum = current.getLineNumber();
            if(curNum != (lastNum + 1)) {
                // we need to move
                lastNum++;
                long ncsn = current.getNcsn();
                nonconformanceDAO.moveNclineD(session, busUnit, ncsn, ncsn, curLetter, curLetter, curNum, lastNum);
                nonconformanceDAO.moveNclineDHist(session, busUnit, ncsn, ncsn, curLetter, curLetter, curNum, lastNum);
                nonconformanceDAO.moveNcDispManager(session, busUnit, ncsn, ncsn, curLetter, curLetter, curNum, lastNum);
                nonconformanceDAO.moveNcDispManagerHist(session, busUnit, ncsn, ncsn, curLetter, curLetter, curNum, lastNum);
            }
        }
        session.flush();
        
        response = new NonconformanceGetRequestDTO();
        response.setNcsn(req.getNcsn());
        response.setncnumber(ncOrig.getNcnumber());
        response.setBusinessUnit(req.getBusinessUnit());
        response.setLoginId(userInfo.getLoginId());
        response.setIsNcViewOnly(false);
        response.setSecurityGroups(userInfo.getSecurityGroups());
        response.setSiteCode(userInfo.getRestrictSupplierSite());
        response.setSupplierNumber(userInfo.getRestrictSupplier());
               
        return response;
    }

    @Transactional
    public NonconformanceDTO splitLetter(NonconformSplitLetterRequestDTO req) {
        NonconformanceDTO response = null;

        Session session = sessionFactory.getCurrentSession();

        Nonconform ncOrig = nonconformanceDAO.getNonconformance(session, req.getNcsn(), req.getBusinessUnit());
        if(ncOrig == null) {
            throw new IllegalArgumentException("NCSN Not Found");
        }

        return response;
    }
}
