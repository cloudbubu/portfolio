/** Shared labels for HTML, SVG charts and editable defaults. User-authored copy stays intact. */
const DataReelI18n = (() => {
  const pairs = {
    'Cancel':'取消','Done':'完成','Save':'保存','Close dialog':'关闭对话框',
    'Share story':'分享故事','Portfolio':'作品集','Sales stories':'销售故事','Warehouse review':'仓库复核',
    'Conversations':'对话','Discover':'发现','Spaces':'空间','Jobs':'任务','Develop':'开发',
    'Notifications':'通知','Collapse':'收起','Expand':'展开',
    'Asia Pacific':'亚太','Europe':'欧洲','North America':'北美','Latin America':'拉丁美洲',
    'Middle East & Africa':'中东与非洲','Middle East & …':'中东与非洲',
    'January':'一月','February':'二月','March':'三月','April':'四月','May':'五月','June':'六月','July':'七月','August':'八月',
    'Jan':'一月','Feb':'二月','Mar':'三月','Apr':'四月','Jun':'六月','Jul':'七月','Aug':'八月',
    'Sales Analysis Dashboard':'销售分析仪表板','Total Revenue (USD)':'总营收（美元）',
    'Avg Growth Rate':'平均增长率','Top Growth Region':'增长率最高区域','Top Revenue Region':'营收最高区域',
    'Highest Growth Rate':'最高增长率','Revenue by Region':'各区域营收','Monthly Revenue Trend':'月度营收趋势',
    'Region':'区域','Type':'类型','Period':'时段','Selected Regions':'所选区域','Revenue (USD M)':'营收（百万美元）','Growth Rate (%)':'增长率（%）',
    'All Regions':'全部区域','Avg Monthly (USD)':'月均营收（美元）','Lowest Month (USD)':'最低月营收（美元）',
    'Peak Month (USD)':'最高月营收（美元）','Growth Trajectory':'营收走势','Month':'月份',
    'Revenue (USD)':'营收（美元）','Share':'占比','Average Growth Rate':'平均增长率',
    'Average Monthly Revenue':'月均营收','Total Revenue':'总营收','Revenue KPIs':'营收关键指标','Region details':'区域详情','Month details':'月度详情',
    'Filter data':'筛选数据','Reset filters':'重置筛选','Export CSV':'导出 CSV',
    'Full screen':'全屏播放','Exit full screen':'退出全屏','Expanded video':'展开视频',
    'Play or pause':'播放或暂停','Replay':'重新播放','Video progress':'视频进度',
    'Download playable story':'下载可播放故事','Copy story summary':'复制故事摘要'
  };
  const reverse = Object.fromEntries(Object.entries(pairs).map(([en,zh])=>[zh,en]));
  const chinese = () => window.datareelLanguage === 'zh';
  function text(en,zh){return chinese()?zh:en;}
  function display(value){
    const map=chinese()?pairs:reverse,source=String(value??'');
    if(map[source])return map[source];
    if(source.includes(' · '))return source.split(' · ').map(display).join(' · ');
    // Dates and source identifiers retain their values; only known region/month tokens change.
    const names=chinese()?pairs:reverse;
    return source.replace(/Asia Pacific|North America|Latin America|Middle East & Africa|Middle East & …|Europe|January|February|March|April|May|June|July|August|Jan(?=[– —])|Feb(?=[– —])|Mar(?=[– —])|Apr(?=[– —])|Jun(?=[– —])|Jul(?=[– —])|Aug(?=[ —])|亚太|北美|拉丁美洲|中东与非洲|欧洲|[一二三四五六七八]月/g,word=>names[word]||word);
  }
  return {text,display,chinese,pairs};
})();
