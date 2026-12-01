import React, { useState } from 'react';
import { 
  FileText, 
  Calendar, 
  Clock, 
  User, 
  ArrowRight, 
  ShieldAlert, 
  X, 
  Tag, 
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/mockData';

export const BlogSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-20 bg-[#111215] text-[#F4F5F7] relative scroll-mt-20 border-b border-[#2A2D36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="p-1 bg-[#1C1E24] text-[#FFD100] rounded border border-[#2A2D36]">
                <BookOpen className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFD100] font-mono">
                Actualitat & Reglamentació FIA
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight text-[#F4F5F7] uppercase">
              Blog Tècnic del Preparador
            </h2>
            <p className="text-[#9CA3AF] text-sm sm:text-base max-w-2xl mt-2">
              Anàlisis rigorosos dels darrers canvis normatius de la FIA, guies de construcció de vehicles de ral·li i recomanacions de manteniment preventiu de seguretat.
            </p>
          </div>
          
          <div className="text-xs text-[#F4F5F7] bg-[#1C1E24] border border-[#2A2D36] px-3.5 py-2 rounded-xl flex items-center gap-2 shrink-0">
            <ShieldAlert className="w-4 h-4 text-[#E10600]" />
            <span>Butlletins Tècnics Homologats 2026</span>
          </div>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-[#1C1E24] rounded-2xl border border-[#2A2D36] hover:border-[#FFD100] transition-colors duration-200 flex flex-col justify-between overflow-hidden group"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F4F5F7] bg-[#E10600] px-2.5 py-0.5 rounded text-[11px] uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="text-[#9CA3AF] flex items-center gap-1 text-[11px]">
                    <Clock className="w-3 h-3 text-[#FFD100]" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold font-heading text-[#F4F5F7] group-hover:text-[#FFD100] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs text-[#9CA3AF] leading-relaxed line-clamp-3">
                  {post.summary}
                </p>

                {post.fiaDocRef && (
                  <div className="p-2.5 bg-[#111215] rounded-lg border border-[#2A2D36] text-[11px] font-mono text-[#9CA3AF] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#FFD100] shrink-0" />
                    <span className="truncate">{post.fiaDocRef}</span>
                  </div>
                )}
              </div>

              <div className="px-6 py-4 bg-[#111215] border-t border-[#2A2D36] flex items-center justify-between">
                <div className="text-xs">
                  <span className="text-[#F4F5F7] font-medium block">{post.author.name}</span>
                  <span className="text-[#9CA3AF] text-[10px]">{post.date}</span>
                </div>

                <button
                  onClick={() => setSelectedPost(post)}
                  className="px-3 py-1.5 rounded-lg bg-[#1C1E24] hover:bg-[#E10600] text-[#F4F5F7] border border-[#2A2D36] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Llegir article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Reader Modal for Full Article */}
        {selectedPost && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 flex items-center justify-center p-4">
            <div className="relative w-full max-w-3xl bg-[#1C1E24] border border-[#2A2D36] rounded-2xl shadow-2xl overflow-hidden transition-colors text-[#F4F5F7]">
              <div className="h-1.5 w-full bg-[#E10600]" />
              
              <div className="p-6 border-b border-[#2A2D36] flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F4F5F7] bg-[#E10600] px-2 py-0.5 rounded">
                      {selectedPost.category}
                    </span>
                    <span className="text-xs text-[#9CA3AF]">{selectedPost.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-[#F4F5F7]">
                    {selectedPost.title}
                  </h3>
                  <p className="text-xs text-[#FFD100] mt-1">
                    Autor: {selectedPost.author.name} ({selectedPost.author.role})
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-2 text-[#9CA3AF] hover:text-[#F4F5F7] rounded-lg hover:bg-[#111215] cursor-pointer"
                  aria-label="Tancar article"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4 text-sm text-[#9CA3AF] leading-relaxed">
                {selectedPost.fiaDocRef && (
                  <div className="p-3 bg-[#111215] border border-[#FFD100] rounded-xl text-[#F4F5F7] text-xs flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#FFD100] shrink-0" />
                    <span>Document de Referència Oficial: <strong>{selectedPost.fiaDocRef}</strong></span>
                  </div>
                )}

                {selectedPost.content.map((paragraph, pIdx) => (
                  <p key={pIdx}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="px-6 py-4 bg-[#111215] border-t border-[#2A2D36] flex justify-between items-center">
                <span className="text-xs text-[#9CA3AF]">
                  Publicat pel Departament Tècnic de PreparadorsEsportius S.A.
                </span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#F4F5F7] bg-[#E10600] hover:bg-[#C40500] rounded-lg transition-colors cursor-pointer"
                >
                  Tancar lectura
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
