import { 
  FileText, 
  Search, 
  Car, 
  ClipboardList, 
  Stamp, 
  Target, 
  Scale,
  Gavel,
  FolderOpen,
  Shield,
  ChevronDown
} from 'lucide-react';
import { documentTypes, documentCategories } from '@/types/document';
import { cn } from '@/lib/utils';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from 'react';

interface SidebarProps {
  activeDocument: string | null;
  onSelectDocument: (id: string) => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'handcuffs': Gavel,
  'search': Search,
  'car': Car,
  'file-text': FileText,
  'clipboard': ClipboardList,
  'stamp': Stamp,
  'target': Target,
  'scale': Scale,
  'gavel': Gavel,
  'folder': FolderOpen,
};

const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'gavel': Gavel,
  'search': Search,
  'folder': FolderOpen,
};

export function Sidebar({ activeDocument, onSelectDocument }: SidebarProps) {
  const [openCategories, setOpenCategories] = useState<string[]>(['mandados', 'investigacao', 'administrativo']);

  const toggleCategory = (categoryId: string) => {
    setOpenCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <aside className="w-72 min-h-screen bg-sidebar text-sidebar-foreground flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-sidebar-primary flex items-center justify-center">
            <Shield className="w-7 h-7 text-sidebar-primary-foreground" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-lg text-sidebar-primary">POLÍCIA FEDERAL</h1>
            <p className="text-xs text-sidebar-foreground/70">Sistema de Documentos</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <p className="text-xs uppercase tracking-wider text-sidebar-foreground/50 mb-4 px-2">
          Documentos
        </p>
        
        {documentCategories.map((category) => {
          const CategoryIcon = categoryIconMap[category.icon] || FolderOpen;
          const categoryDocs = documentTypes.filter(doc => doc.category === category.id);
          const isOpen = openCategories.includes(category.id);
          
          return (
            <Collapsible 
              key={category.id} 
              open={isOpen} 
              onOpenChange={() => toggleCategory(category.id)}
              className="mb-2"
            >
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-sidebar-accent transition-colors">
                  <div className="flex items-center gap-2">
                    <CategoryIcon className="w-4 h-4 text-sidebar-primary" />
                    <span className="text-sm font-medium">{category.title}</span>
                  </div>
                  <ChevronDown className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    isOpen && "rotate-180"
                  )} />
                </div>
              </CollapsibleTrigger>
              
              <CollapsibleContent className="mt-1 ml-2 space-y-1">
                {categoryDocs.map((doc) => {
                  const Icon = iconMap[doc.icon] || FileText;
                  const isActive = activeDocument === doc.id;
                  
                  return (
                    <button
                      key={doc.id}
                      onClick={() => onSelectDocument(doc.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left",
                        isActive 
                          ? "bg-sidebar-accent text-sidebar-primary border-l-4 border-sidebar-primary -ml-1 pl-4"
                          : "hover:bg-sidebar-accent/50 text-sidebar-foreground/80"
                      )}
                    >
                      <Icon className={cn(
                        "w-4 h-4 flex-shrink-0",
                        isActive ? "text-sidebar-primary" : "text-sidebar-foreground/60"
                      )} />
                      <span className="text-sm truncate">{doc.shortTitle}</span>
                    </button>
                  );
                })}
              </CollapsibleContent>
            </Collapsible>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/50 text-center">
          Sistema RP FiveM
        </p>
        <p className="text-xs text-sidebar-foreground/30 text-center mt-1">
          v1.0.0
        </p>
      </div>
    </aside>
  );
}
