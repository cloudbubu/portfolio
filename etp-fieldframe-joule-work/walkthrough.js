// These scene fixtures illustrate the existing scripted workflow; they call no services.
(() => {
  const scene = new URLSearchParams(location.search).get('walkthrough');
  if (!['task', 'capability', 'exception', 'receipt'].includes(scene)) return;
  state = initialState();
  Object.assign(state, {page:'space', space:true, rail:false});
  if (scene === 'capability') Object.assign(state, {role:'Warehouse coordinator', phase:1, tab:'capabilities', matched:true, matchChecked:true});
  if (scene === 'exception') Object.assign(state, {role:'Frontline operator', phase:5, tab:'frontline', matched:true, matchChecked:true, target:'T-108'});
  if (scene === 'receipt') Object.assign(state, {role:'Frontline operator', phase:5, tab:'edge', matched:true, matchChecked:true, target:'T-104', checked:true, contentsChecked:true, receipt:true, linkOnline:false});
  const baseSceneRender = render;
  render = function () {
    baseSceneRender();
    const banner = document.createElement('p');
    banner.id = 'walkthrough-scene-note';
    banner.textContent = new URLSearchParams(location.search).get('lang') === 'zh' ? '场景预置 · 示例数据 · 无真实系统连接' : 'Preset scene · sample data · no live system connection';
    banner.style.cssText = 'margin:0 0 12px;font-size:13px;line-height:1.6;color:#52647b';
    main.querySelector('.space-heading')?.after(banner);
  };
  render();
})();
