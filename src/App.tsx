import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PlayCircle, 
  Zap, 
  Eye, 
  Settings2, 
  HelpCircle, 
  FileText, 
  Bell, 
  Settings,
  ChevronRight,
  Plus,
  ArrowRight,
  Search,
  Filter,
  Download,
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  Clock,
  Activity,
  Database,
  ShieldCheck,
  Cpu,
  History,
  Rocket,
  Info,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Lock,
  Mail,
  Cloud
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewType } from './types';

// --- Components ---

const Sidebar = ({ activeView, onViewChange }: { activeView: ViewType, onViewChange: (v: ViewType) => void }) => {
  const menuItems = [
    { id: 'welcome', label: '开始', icon: PlayCircle },
    { id: 'tasks', label: '任务流', icon: Zap },
    { id: 'optimization', label: 'M3 优化', icon: Rocket },
    { id: 'trace', label: '全链路追踪', icon: Eye },
    { id: 'audit', label: '审计与合规', icon: ShieldCheck },
    { id: 'plugins', label: '配置中心', icon: Settings2 },
  ];

  if (activeView === 'login') return null;

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 z-40 bg-surface border-r border-outline-variant/15 flex flex-col py-6">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
          <Activity size={18} />
        </div>
        <div>
          <h1 className="font-headline text-lg font-black text-primary tracking-tighter">控制塔</h1>
          <p className="font-sans text-[10px] uppercase tracking-widest font-bold text-on-surface-variant opacity-60">企业控制台</p>
        </div>
      </div>
      
      <nav className="flex-1 px-2 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewType)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-sans text-xs uppercase tracking-widest font-bold ${
              activeView === item.id 
                ? 'bg-primary text-white shadow-sm' 
                : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
            }`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-outline-variant/10 px-2 space-y-1">
        <button className="w-full flex items-center gap-3 text-on-surface-variant hover:text-primary px-4 py-2 rounded-lg transition-all font-sans text-[11px] uppercase tracking-widest font-bold">
          <HelpCircle size={18} />
          <span>支持</span>
        </button>
        <button className="w-full flex items-center gap-3 text-on-surface-variant hover:text-primary px-4 py-2 rounded-lg transition-all font-sans text-[11px] uppercase tracking-widest font-bold">
          <FileText size={18} />
          <span>文档</span>
        </button>
      </div>
    </aside>
  );
};

const Topbar = ({ activeView }: { activeView: ViewType }) => {
  if (activeView === 'login') return null;

  return (
    <header className="sticky top-0 z-50 bg-surface-bright/80 backdrop-blur-md flex justify-between items-center w-full pl-72 pr-8 py-3 shadow-sm border-b border-outline-variant/10">
      <div className="flex items-center gap-6">
        <span className="text-xl font-bold tracking-tighter text-primary font-headline">HOLO AI</span>
        <div className="h-4 w-[1px] bg-outline-variant/30"></div>
        <div className="text-primary font-bold border-b-2 border-primary py-1 font-headline text-sm tracking-tight">
          租户：全局管理员
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">
          <Bell size={20} />
        </button>
        <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">
          <Settings size={20} />
        </button>
        <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 ml-2">
          <img 
            src="https://picsum.photos/seed/admin/100/100" 
            alt="User" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};

// --- Views ---

const LoginView = ({ onLogin }: { onLogin: () => void }) => (
  <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-surface relative overflow-hidden">
    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#081123 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }}></div>
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-tertiary-fixed/20 blur-[120px] rounded-full pointer-events-none"></div>
    
    <div className="w-full max-w-[440px] z-10">
      <div className="flex flex-col items-center mb-12">
        <div className="mb-6 bg-primary p-3 rounded-xl shadow-lg text-white">
          <Cloud size={40} />
        </div>
        <h1 className="font-headline text-4xl font-extrabold tracking-tighter text-primary mb-2">HOLO AI</h1>
        <p className="text-on-surface-variant font-medium tracking-tight">Control Tower</p>
      </div>

      <div className="bg-surface-container-lowest rounded-xl p-10 shadow-[0_8px_32px_rgba(25,28,30,0.04),0_2px_8px_rgba(25,28,30,0.06)]">
        <h2 className="font-headline text-xl font-bold text-on-surface mb-1">欢迎登录 HOLO AI 控制塔</h2>
        <p className="text-on-surface-variant text-sm mb-8">以 AI 自迭代驱动您的 B2B 策略。</p>
        
        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div className="space-y-1.5">
            <label className="text-[0.6875rem] font-bold uppercase tracking-widest text-on-surface-variant ml-1">邮箱地址</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant" size={18} />
              <input 
                type="email" 
                placeholder="name@company.com" 
                className="w-full pl-11 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/10 transition-all"
                required
              />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <div className="flex justify-between items-center ml-1">
              <label className="text-[0.6875rem] font-bold uppercase tracking-widest text-on-surface-variant">密码</label>
              <button type="button" className="text-[0.6875rem] font-bold text-on-tertiary-container hover:underline uppercase tracking-widest">忘记密码？</button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline-variant" size={18} />
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full pl-11 pr-4 py-3 bg-surface-container-low border-none rounded-lg focus:ring-2 focus:ring-primary/10 transition-all"
                required
              />
            </div>
          </div>

          <div className="flex items-center px-1">
            <input type="checkbox" id="remember" className="rounded border-outline-variant text-primary focus:ring-primary/20" />
            <label htmlFor="remember" className="ml-2.5 text-sm text-on-surface-variant font-medium">保持登录状态 30 天</label>
          </div>

          <button type="submit" className="w-full bg-primary text-white font-headline font-bold py-3.5 rounded-lg shadow-md hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4">
            <span>登录控制台</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-outline-variant/10 flex flex-col items-center gap-4">
          <p className="text-sm text-on-surface-variant">首次使用该平台？</p>
          <div className="flex gap-4">
            <button className="text-sm font-bold text-primary hover:underline">立即注册</button>
            <div className="w-px h-4 bg-outline-variant/30 self-center"></div>
            <button className="text-sm font-bold text-primary hover:underline">联系支持</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const WelcomeView = () => (
  <div className="max-w-6xl mx-auto px-8 py-12">
    <div className="mb-12">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-on-tertiary-container font-headline text-sm font-bold">上手指南</span>
        <ChevronRight size={12} className="text-on-surface-variant" />
        <span className="text-on-surface-variant font-sans text-sm">新手入门</span>
      </div>
      <h1 className="font-headline text-4xl font-extrabold text-primary tracking-tight mb-2">欢迎来到 HOLO AI</h1>
      <p className="font-sans text-on-surface-variant text-lg">让我们开始配置您的第一个自迭代闭环。</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
      {[
        { step: 1, title: '创建任务流', desc: '初始化您的神经基线，配置新的工作流序列。定义输入参数和成功指标。', action: '前往工作流', color: 'border-primary' },
        { step: 2, title: 'M3 优化', desc: '使用 M3 引擎微调您的模型参数。针对延迟、准确性和资源成本进行权重调整。', action: '前往优化中心', color: 'border-on-tertiary-container' },
        { step: 3, title: '审计与门禁', desc: '风险趋势的最终审查。我们的自动化门禁会根据您的企业合规政策验证结论。', action: '前往审计', color: 'border-secondary' },
      ].map((item) => (
        <div key={item.step} className={`bg-surface-container-lowest rounded-xl p-6 transition-all hover:shadow-lg border-l-4 ${item.color}`}>
          <div className="flex justify-between items-start mb-8">
            <span className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">{item.step}</span>
          </div>
          <h3 className="font-headline text-xl font-bold text-primary mb-3">{item.title}</h3>
          <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-8">{item.desc}</p>
          <button className="w-full py-3 bg-surface-container-low text-primary font-bold text-sm rounded-lg flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all">
            {item.action}
            <ArrowRight size={16} />
          </button>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="font-headline text-xs uppercase tracking-widest font-bold text-on-surface-variant mb-6">入门视频</h2>
        <div className="space-y-4">
          {[
            { title: '系统架构 101', desc: '了解 HOLO AI 的神经骨干网。', time: '4:25 分钟' },
            { title: '扩展您的第一个闭环', desc: '多租户优化的最佳实践。', time: '6:12 分钟' },
          ].map((v, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-xl shadow-sm hover:bg-white transition-colors cursor-pointer group">
              <div className="relative w-32 h-20 bg-primary-container rounded-md overflow-hidden flex items-center justify-center">
                <PlayCircle className="text-white z-10 group-hover:scale-110 transition-transform" size={32} />
              </div>
              <div>
                <h4 className="font-headline text-sm font-bold text-primary">{v.title}</h4>
                <p className="text-xs text-on-surface-variant mt-1">{v.desc}</p>
                <span className="text-[10px] text-on-tertiary-container font-bold mt-2 inline-block">{v.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className="font-headline text-xs uppercase tracking-widest font-bold text-on-surface-variant mb-6">帮助文档</h2>
        <div className="bg-surface-container-low rounded-xl p-6">
          <ul className="space-y-4">
            {['部署策略指南', 'API 参考与 SDK', '合规与治理文档'].map((doc) => (
              <li key={doc}>
                <button className="w-full flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <FileText className="text-on-tertiary-container" size={18} />
                    <span className="font-sans text-sm font-medium text-primary">{doc}</span>
                  </div>
                  <ArrowRight className="text-outline-variant group-hover:translate-x-1 transition-transform" size={18} />
                </button>
              </li>
            ))}
            <li className="pt-4 border-t border-outline-variant/10">
              <button className="inline-flex items-center gap-2 text-on-tertiary-container font-bold text-sm hover:underline">
                查看完整知识库
                <Settings2 size={14} />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const TasksView = () => (
  <div className="p-8 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
      <div>
        <nav className="flex items-center gap-2 text-on-surface-variant mb-2 text-sm">
          <span className="font-semibold text-primary">运行与优化</span>
          <ChevronRight size={12} />
          <span className="text-on-surface-variant">任务流</span>
        </nav>
        <h2 className="font-headline text-3xl font-extrabold text-primary tracking-tight">任务流</h2>
      </div>
      <button className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
        <Plus size={18} />
        创建新任务
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border-l-4 border-primary">
        <div className="flex justify-between items-start mb-2">
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">活跃任务总数</p>
          <Zap size={16} className="text-on-tertiary-container" />
        </div>
        <p className="font-headline text-4xl font-extrabold text-primary">24</p>
        <p className="text-xs text-on-surface-variant mt-2 font-medium">比上一小时 +3</p>
      </div>
      <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border-l-4 border-error">
        <div className="flex justify-between items-start mb-2">
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">最近 24 小时失败数</p>
          <AlertCircle size={16} className="text-error" />
        </div>
        <p className="font-headline text-4xl font-extrabold text-primary">02</p>
        <p className="text-xs text-on-surface-variant mt-2 font-medium">1.4% 失败率</p>
      </div>
      <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border-l-4 border-on-tertiary-container">
        <div className="flex justify-between items-start mb-2">
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">成功率</p>
          <CheckCircle2 size={16} className="text-on-tertiary-container" />
        </div>
        <p className="font-headline text-4xl font-extrabold text-primary">98.6%</p>
        <div className="w-full bg-surface-container-high h-1 rounded-full mt-4">
          <div className="bg-on-tertiary-container h-1 rounded-full w-[98.6%]"></div>
        </div>
      </div>
    </div>

    <div className="bg-surface-container-low p-4 rounded-xl mb-6 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-outline-variant/20">
        <Filter size={14} className="text-on-surface-variant" />
        <select className="bg-transparent border-none text-sm font-semibold focus:ring-0 p-0 text-primary">
          <option>所有状态</option>
          <option>运行中</option>
          <option>已完成</option>
          <option>失败</option>
        </select>
      </div>
      <div className="flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-outline-variant/20">
        <Clock size={14} className="text-on-surface-variant" />
        <select className="bg-transparent border-none text-sm font-semibold focus:ring-0 p-0 text-primary">
          <option>最近 24 小时</option>
          <option>最近 7 天</option>
        </select>
      </div>
      <div className="ml-auto relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={14} />
        <input 
          type="text" 
          placeholder="搜索任务..." 
          className="bg-surface-container-lowest border border-outline-variant/20 pl-10 pr-4 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/10"
        />
      </div>
    </div>

    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
      <table className="control-table">
        <thead>
          <tr>
            <th>任务名称</th>
            <th>状态</th>
            <th>运行进度</th>
            <th>开始时间</th>
            <th className="text-right">操作</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-container-low">
          {[
            { name: 'Neural_Processor_V4_Daily', id: 'TSK-0921-A', status: 'running', progress: 85, time: '10月 24日, 14:20:05', duration: '02h 15m' },
            { name: 'Data_Ingestion_S3_Batch', id: 'TSK-0844-B', status: 'completed', progress: 100, time: '10月 24日, 09:12:44', duration: '结束于: 10:05:12' },
            { name: 'Model_Retraining_Cycle_X', id: 'TSK-0711-C', status: 'failed', progress: 42, time: '10月 23日, 23:45:00', duration: '退出代码: 127' },
            { name: 'Security_Audit_Log_Aggregation', id: 'TSK-1122-Z', status: 'running', progress: 12, time: '10月 24日, 16:30:10', duration: '00h 05m' },
          ].map((task) => (
            <tr key={task.id} className="group">
              <td>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-primary">{task.name}</span>
                  <span className="text-[10px] text-on-surface-variant font-medium">ID: {task.id}</span>
                </div>
              </td>
              <td>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  task.status === 'running' ? 'bg-green-100 text-green-700' : 
                  task.status === 'completed' ? 'bg-slate-100 text-slate-600' : 'bg-error-container text-on-error-container'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                    task.status === 'running' ? 'bg-green-500 animate-pulse' : 
                    task.status === 'completed' ? 'bg-slate-400' : 'bg-error'
                  }`}></span>
                  {task.status === 'running' ? '运行中' : task.status === 'completed' ? '已完成' : '失败'}
                </span>
              </td>
              <td>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-surface-container-high h-1.5 rounded-full max-w-[120px]">
                    <div className={`h-1.5 rounded-full ${task.status === 'failed' ? 'bg-error' : 'bg-on-tertiary-container'}`} style={{ width: `${task.progress}%` }}></div>
                  </div>
                  <span className={`text-xs font-bold ${task.status === 'failed' ? 'text-error' : 'text-primary'}`}>{task.progress}%</span>
                </div>
              </td>
              <td>
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-primary">{task.time}</span>
                  <span className="text-[10px] text-on-surface-variant font-medium">{task.duration}</span>
                </div>
              </td>
              <td className="text-right">
                <button className="p-1.5 hover:bg-surface-container-low rounded-md transition-colors text-on-surface-variant">
                  <MoreVertical size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="px-6 py-4 border-t border-surface-container-low flex items-center justify-between">
        <p className="text-xs text-on-surface-variant font-medium">显示 24 个活跃任务中的 4 个</p>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-surface-container-low rounded text-xs font-bold text-on-surface-variant cursor-not-allowed">上一页</button>
          <button className="px-3 py-1 bg-primary text-white rounded text-xs font-bold">下一页</button>
        </div>
      </div>
    </div>
  </div>
);

const TraceView = () => (
  <div className="p-8 max-w-7xl mx-auto">
    <div className="mb-10">
      <nav className="flex items-center gap-2 text-on-surface-variant mb-2 text-sm">
        <span className="font-semibold text-primary">观察与治理</span>
        <ChevronRight size={12} />
        <span className="text-on-surface-variant">全链路追踪</span>
      </nav>
      <h2 className="font-headline text-3xl font-extrabold text-primary tracking-tight">全链路追踪</h2>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
      <div className="lg:col-span-3 bg-surface-container-lowest rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-headline font-bold text-primary">实时流量监控</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-surface-container-low rounded text-[10px] font-bold text-primary">1H</button>
            <button className="px-3 py-1 bg-primary text-white rounded text-[10px] font-bold">6H</button>
            <button className="px-3 py-1 bg-surface-container-low rounded text-[10px] font-bold text-primary">24H</button>
          </div>
        </div>
        <div className="h-64 flex items-end gap-1 px-2">
          {Array.from({ length: 48 }).map((_, i) => (
            <div 
              key={i} 
              className="flex-1 bg-on-tertiary-container/20 rounded-t-sm hover:bg-on-tertiary-container transition-all cursor-pointer relative group"
              style={{ height: `${Math.random() * 80 + 20}%` }}
            >
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-primary text-white text-[10px] py-1 px-2 rounded whitespace-nowrap z-10">
                {Math.floor(Math.random() * 1000)} req/s
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
          <span>12:00</span>
          <span>14:00</span>
          <span>16:00</span>
          <span>18:00</span>
        </div>
      </div>
      <div className="space-y-6">
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">平均延迟</h3>
          <p className="font-headline text-3xl font-extrabold text-primary">124ms</p>
          <div className="flex items-center gap-1 text-green-600 text-[10px] font-bold mt-1">
            <TrendingDown size={12} />
            <span>-12% 比昨日</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">错误率 (P99)</h3>
          <p className="font-headline text-3xl font-extrabold text-error">0.02%</p>
          <div className="flex items-center gap-1 text-error text-[10px] font-bold mt-1">
            <TrendingUp size={12} />
            <span>+0.01% 比昨日</span>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-surface-container-low flex justify-between items-center">
        <h3 className="font-headline font-bold text-primary">最近异常事件</h3>
        <button className="text-xs font-bold text-on-tertiary-container hover:underline">查看全部日志</button>
      </div>
      <div className="divide-y divide-surface-container-low">
        {[
          { id: 'EVT-001', service: 'Auth_Service', msg: 'Token validation timeout', time: '2 分钟前', risk: 'medium' },
          { id: 'EVT-002', service: 'Payment_Gateway', msg: 'Upstream API 502 error', time: '15 分钟前', risk: 'high' },
          { id: 'EVT-003', service: 'Neural_Engine', msg: 'Memory threshold exceeded (85%)', time: '42 分钟前', risk: 'low' },
        ].map((evt) => (
          <div key={evt.id} className="px-6 py-4 flex items-center gap-4 hover:bg-surface-container-low transition-colors">
            <div className={`w-2 h-2 rounded-full ${
              evt.risk === 'high' ? 'bg-error' : evt.risk === 'medium' ? 'bg-orange-400' : 'bg-blue-400'
            }`}></div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-primary">{evt.service}</span>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">ID: {evt.id}</span>
              </div>
              <p className="text-xs text-on-surface-variant mt-0.5">{evt.msg}</p>
            </div>
            <span className="text-xs text-on-surface-variant font-medium">{evt.time}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const PluginsView = () => (
  <div className="p-8 max-w-7xl mx-auto">
    <div className="flex justify-between items-end mb-10">
      <div>
        <nav className="flex items-center gap-2 text-on-surface-variant mb-2 text-sm">
          <span className="font-semibold text-primary">配置中心</span>
          <ChevronRight size={12} />
          <span className="text-on-surface-variant">插件与集成</span>
        </nav>
        <h2 className="font-headline text-3xl font-extrabold text-primary tracking-tight">插件与集成</h2>
      </div>
      <button className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
        <Plus size={18} />
        添加新插件
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { name: 'OpenAI GPT-4o', category: 'LLM Provider', status: 'active', icon: Cpu, desc: '主要推理引擎，用于复杂决策和策略生成。' },
        { name: 'AWS S3 Connector', category: 'Storage', status: 'active', icon: Database, desc: '自动同步任务流产出到企业级存储桶。' },
        { name: 'Slack Notifications', category: 'Communication', status: 'inactive', icon: Bell, desc: '实时推送任务状态和异常告警到指定频道。' },
        { name: 'Stripe Billing', category: 'Finance', status: 'active', icon: ShieldCheck, desc: '处理多租户订阅和资源消耗计费。' },
        { name: 'Custom Python Runner', category: 'Runtime', status: 'pending', icon: Rocket, desc: '执行自定义业务逻辑脚本。' },
      ].map((plugin) => (
        <div key={plugin.name} className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/10 hover:border-primary/20 transition-all group">
          <div className="flex justify-between items-start mb-6">
            <div className={`p-3 rounded-xl ${plugin.status === 'active' ? 'bg-primary/5 text-primary' : 'bg-surface-container-low text-on-surface-variant'}`}>
              <plugin.icon size={24} />
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${
              plugin.status === 'active' ? 'bg-green-100 text-green-700' : 
              plugin.status === 'inactive' ? 'bg-slate-100 text-slate-600' : 'bg-orange-100 text-orange-700'
            }`}>
              {plugin.status === 'active' ? '已激活' : plugin.status === 'inactive' ? '未激活' : '待配置'}
            </span>
          </div>
          <h3 className="font-headline font-bold text-primary mb-1">{plugin.name}</h3>
          <p className="text-[10px] font-bold text-on-tertiary-container uppercase tracking-widest mb-3">{plugin.category}</p>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-6">{plugin.desc}</p>
          <div className="flex gap-2">
            <button className="flex-1 py-2 bg-surface-container-low text-primary font-bold text-xs rounded-lg hover:bg-primary hover:text-white transition-all">
              配置参数
            </button>
            <button className="p-2 bg-surface-container-low text-on-surface-variant rounded-lg hover:bg-error-container hover:text-on-error-container transition-all">
              <RefreshCw size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const OptimizationView = () => (
  <div className="p-8 max-w-7xl mx-auto">
    <div className="mb-10">
      <nav className="flex items-center gap-2 text-on-surface-variant mb-2 text-sm">
        <span className="font-semibold text-primary">运行与优化</span>
        <ChevronRight size={12} />
        <span className="text-on-surface-variant">M3 优化引擎</span>
      </nav>
      <h2 className="font-headline text-3xl font-extrabold text-primary tracking-tight">M3 优化引擎</h2>
    </div>

    <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm mb-8">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          <h3 className="font-headline text-xl font-bold text-primary mb-6">性能权重调节</h3>
          <div className="space-y-8">
            {[
              { label: '延迟 (Latency)', value: 75, color: 'bg-primary' },
              { label: '成本 (Cost)', value: 40, color: 'bg-on-tertiary-container' },
              { label: '准确度 (Accuracy)', value: 95, color: 'bg-green-500' },
            ].map((slider) => (
              <div key={slider.label} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-primary">{slider.label}</span>
                  <span className="text-sm font-bold text-on-surface-variant">{slider.value}%</span>
                </div>
                <div className="h-2 bg-surface-container-low rounded-full overflow-hidden">
                  <div className={`h-full ${slider.color} rounded-full`} style={{ width: `${slider.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 p-4 bg-surface-container-low rounded-xl flex items-start gap-3">
            <Info size={18} className="text-on-tertiary-container mt-0.5" />
            <p className="text-xs text-on-surface-variant leading-relaxed">
              <strong>优化建议：</strong> 当前准确度权重极高，可能会导致推理成本上升 24%。建议在非核心任务中适当降低准确度以平衡成本。
            </p>
          </div>
        </div>
        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-primary text-white p-6 rounded-xl shadow-lg">
            <h4 className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-4">当前优化方案</h4>
            <p className="font-headline text-2xl font-bold mb-2">High Precision</p>
            <p className="text-xs opacity-80 mb-6">针对金融级审计和决策优化的预设方案。</p>
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-lg font-bold text-sm transition-all">
              切换预设
            </button>
          </div>
          <button className="w-full py-4 bg-on-tertiary-container text-white rounded-xl font-bold shadow-lg shadow-on-tertiary-container/20 hover:opacity-90 transition-all">
            应用优化参数
          </button>
        </div>
      </div>
    </div>
  </div>
);

const AuditView = () => (
  <div className="p-8 max-w-7xl mx-auto">
    <div className="mb-10">
      <nav className="flex items-center gap-2 text-on-surface-variant mb-2 text-sm">
        <span className="font-semibold text-primary">观察与治理</span>
        <ChevronRight size={12} />
        <span className="text-on-surface-variant">审计与合规</span>
      </nav>
      <h2 className="font-headline text-3xl font-extrabold text-primary tracking-tight">审计与合规</h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {[
        { label: '合规评分', value: '94/100', icon: ShieldCheck, color: 'text-green-600' },
        { label: '待处理警报', value: '03', icon: AlertCircle, color: 'text-orange-500' },
        { label: '已审计事件', value: '1,284', icon: History, color: 'text-primary' },
        { label: '策略版本', value: 'v2.4.1', icon: FileText, color: 'text-on-tertiary-container' },
      ].map((stat, i) => (
        <div key={i} className="bg-surface-container-lowest p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <stat.icon size={16} className={stat.color} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{stat.label}</span>
          </div>
          <p className="font-headline text-2xl font-extrabold text-primary">{stat.value}</p>
        </div>
      ))}
    </div>

    <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-surface-container-low flex justify-between items-center">
        <h3 className="font-headline font-bold text-primary">审计日志</h3>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-surface-container-low rounded-lg text-xs font-bold text-primary">
            <Download size={14} />
            导出报告
          </button>
        </div>
      </div>
      <table className="control-table">
        <thead>
          <tr>
            <th>时间戳</th>
            <th>操作员</th>
            <th>操作类型</th>
            <th>资源</th>
            <th>风险等级</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-container-low">
          {[
            { time: '2024-10-24 18:45:12', user: 'admin@holo.ai', action: 'Update_Policy', resource: 'Neural_Gate_V2', risk: 'low' },
            { time: '2024-10-24 17:30:05', user: 'system_iter', action: 'Auto_Scaling', resource: 'Compute_Cluster_A', risk: 'low' },
            { time: '2024-10-24 16:12:44', user: 'dev_01@holo.ai', action: 'Delete_Plugin', resource: 'Legacy_Connector', risk: 'medium' },
            { time: '2024-10-24 14:05:22', user: 'admin@holo.ai', action: 'Access_Secret', resource: 'OpenAI_API_Key', risk: 'high' },
          ].map((log, i) => (
            <tr key={i}>
              <td className="text-xs font-medium text-on-surface-variant">{log.time}</td>
              <td className="text-sm font-semibold text-primary">{log.user}</td>
              <td className="text-xs font-bold text-on-tertiary-container uppercase tracking-widest">{log.action}</td>
              <td className="text-xs font-medium text-on-surface-variant">{log.resource}</td>
              <td>
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                  log.risk === 'high' ? 'bg-error-container text-on-error-container' : 
                  log.risk === 'medium' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                }`}>
                  {log.risk}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const GatekeeperView = () => (
  <div className="p-8 max-w-7xl mx-auto">
    <div className="mb-10">
      <nav className="flex items-center gap-2 text-on-surface-variant mb-2 text-sm">
        <span className="font-semibold text-primary">观察与治理</span>
        <ChevronRight size={12} />
        <span className="text-on-surface-variant">自动化门禁</span>
      </nav>
      <h2 className="font-headline text-3xl font-extrabold text-primary tracking-tight">自动化门禁</h2>
    </div>

    <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-outline-variant/10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="font-headline text-xl font-bold text-primary">策略门禁状态</h3>
          <p className="text-sm text-on-surface-variant mt-1">根据企业合规政策自动拦截高风险输出。</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-widest">
          <ShieldCheck size={16} />
          <span>运行正常</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">活跃策略</h4>
          {[
            { name: 'PII_Data_Leak_Prevention', status: 'enabled', hits: 124 },
            { name: 'Bias_and_Fairness_Check', status: 'enabled', hits: 42 },
            { name: 'Toxic_Content_Filter', status: 'enabled', hits: 8 },
            { name: 'Financial_Compliance_Gate', status: 'disabled', hits: 0 },
          ].map((policy) => (
            <div key={policy.name} className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${policy.status === 'enabled' ? 'bg-green-500' : 'bg-outline-variant'}`}></div>
                <span className="text-sm font-bold text-primary">{policy.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-on-surface-variant">{policy.hits} 次拦截</span>
                <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${policy.status === 'enabled' ? 'bg-primary' : 'bg-outline-variant'}`}>
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${policy.status === 'enabled' ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-primary text-white p-8 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Lock size={120} />
          </div>
          <h4 className="font-headline text-lg font-bold mb-4">紧急熔断机制</h4>
          <p className="text-sm opacity-80 mb-8 leading-relaxed">
            在检测到大规模策略违规或系统性风险时，控制塔将自动进入熔断状态，停止所有非核心 AI 任务流。
          </p>
          <button className="w-full py-4 bg-error text-white rounded-xl font-bold shadow-lg shadow-error/20 hover:opacity-90 transition-all uppercase tracking-widest text-xs">
            手动触发熔断
          </button>
        </div>
      </div>
    </div>
  </div>
);

const MemoryView = () => (
  <div className="p-8 max-w-7xl mx-auto">
    <div className="mb-10">
      <nav className="flex items-center gap-2 text-on-surface-variant mb-2 text-sm">
        <span className="font-semibold text-primary">配置中心</span>
        <ChevronRight size={12} />
        <span className="text-on-surface-variant">神经记忆</span>
      </nav>
      <h2 className="font-headline text-3xl font-extrabold text-primary tracking-tight">神经记忆</h2>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline font-bold text-primary">记忆向量分布</h3>
            <button className="text-xs font-bold text-on-tertiary-container hover:underline">优化索引</button>
          </div>
          <div className="grid grid-cols-6 gap-2 h-48 items-end">
            {Array.from({ length: 30 }).map((_, i) => (
              <div 
                key={i} 
                className="bg-primary/10 rounded-sm hover:bg-primary transition-all cursor-pointer"
                style={{ height: `${Math.random() * 100}%` }}
              ></div>
            ))}
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-surface-container-low">
            <h3 className="font-headline font-bold text-primary">长短期记忆 (LTM/STM)</h3>
          </div>
          <div className="p-6 space-y-4">
            {[
              { label: '短期上下文缓存', value: '4.2 GB', usage: 65 },
              { label: '长期知识库索引', value: '128.5 GB', usage: 22 },
              { label: '用户偏好向量', value: '850 MB', usage: 88 },
            ].map((mem) => (
              <div key={mem.label} className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-primary">{mem.label}</span>
                  <span className="text-on-surface-variant">{mem.value}</span>
                </div>
                <div className="h-2 bg-surface-container-low rounded-full overflow-hidden">
                  <div className="h-full bg-on-tertiary-container rounded-full" style={{ width: `${mem.usage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">记忆检索率</h3>
          <p className="font-headline text-3xl font-extrabold text-primary">99.98%</p>
          <p className="text-xs text-on-surface-variant mt-2">平均检索延迟: 14ms</p>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">遗忘曲线优化</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
            系统正在自动清理超过 90 天未被检索的低权重向量，以维持高性能。
          </p>
          <button className="w-full py-2 bg-surface-container-low text-primary font-bold text-xs rounded-lg hover:bg-primary hover:text-white transition-all">
            手动清理
          </button>
        </div>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('login');

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <div className="flex flex-col min-h-screen">
        <Topbar activeView={activeView} />
        <main className={`${activeView !== 'login' ? 'pl-64' : ''} flex-1`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeView === 'login' && <LoginView onLogin={() => setActiveView('welcome')} />}
              {activeView === 'welcome' && <WelcomeView />}
              {activeView === 'tasks' && <TasksView />}
              {activeView === 'trace' && <TraceView />}
              {activeView === 'plugins' && <PluginsView />}
              {activeView === 'optimization' && <OptimizationView />}
              {activeView === 'audit' && <AuditView />}
              {activeView === 'gatekeeper' && <GatekeeperView />}
              {activeView === 'memory' && <MemoryView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
