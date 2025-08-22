import { motion } from 'framer-motion';
import { Calendar, Clock, User, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const blogPosts = [
  {
    id: 1,
    title: "Building My First RAG Chatbot: Lessons Learned",
    excerpt: "Exploring the challenges and breakthroughs in creating an end-to-end NLP pipeline for document ingestion and semantic search.",
    content: "When I first started working on my RAG chatbot project, I had no idea how complex the world of natural language processing could be...",
    date: "2024-12-15",
    readTime: "8 min read",
    tags: ["AI/ML", "Python", "NLP", "LangChain"],
    author: "Apurbo Barua"
  },
  {
    id: 2,
    title: "From Teaching Assistant to Software Engineer: My Journey",
    excerpt: "Reflecting on how mentoring 300+ students shaped my approach to software development and problem-solving.",
    content: "Being a teaching assistant for CS 110 at the University of Arizona has been one of the most rewarding experiences of my academic journey...",
    date: "2024-11-28",
    readTime: "6 min read",
    tags: ["Career", "Education", "Reflection"],
    author: "Apurbo Barua"
  },
  {
    id: 3,
    title: "Real-Time Monitoring: Building a Website Status Checker",
    excerpt: "The technical journey of creating a comprehensive uptime monitoring tool with dashboard analytics and alert systems.",
    content: "In today's digital world, website reliability is crucial. That's why I decided to build a comprehensive website status checker...",
    date: "2024-11-10",
    readTime: "10 min read",
    tags: ["Web Development", "JavaScript", "Monitoring", "APIs"],
    author: "Apurbo Barua"
  },
  {
    id: 4,
    title: "Solving Food Waste with Technology: Campus Connect",
    excerpt: "How I created a platform to redistribute surplus food on campus using real-time matching and impact tracking.",
    content: "Food waste is a significant problem on college campuses. I wanted to create a solution that could make a real difference...",
    date: "2024-10-22",
    readTime: "7 min read",
    tags: ["Social Impact", "React", "Firebase", "Sustainability"],
    author: "Apurbo Barua"
  },
  {
    id: 5,
    title: "The Art of Algorithm Visualization: Building a Sort Visualizer",
    excerpt: "Creating an interactive educational tool to help students understand sorting algorithms through animated visualizations.",
    content: "Algorithms can be abstract and difficult to grasp for many students. Visual representation makes all the difference...",
    date: "2024-10-05",
    readTime: "5 min read",
    tags: ["Education", "Python", "Algorithms", "Visualization"],
    author: "Apurbo Barua"
  }
];

export function BlogsPage() {
  return (
    <div className="min-h-screen pt-16">
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/30 via-background to-red-900/20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-foreground via-red-400 to-red-600 bg-clip-text text-transparent">
                Blogs & Reflections
              </span>
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed">
              My thoughts on technology, projects, and learning experiences in software engineering and AI.
            </p>
          </motion.div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass-card border-red-500/20 hover-lift h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="border-red-500/50 text-red-400">
                        {post.tags[0]}
                      </Badge>
                      <div className="flex items-center text-sm text-white">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <CardTitle className="text-xl text-white group-hover:text-red-400 transition-colors duration-300">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-white leading-relaxed">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-white">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 pt-2">
                      {post.tags.slice(1).map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs bg-red-500/10 text-red-400 border-red-500/30"
                        >
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Coming Soon Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 text-center"
          >
            <Card className="glass-card border-red-500/20 p-8">
              <h3 className="text-2xl font-bold text-white mb-4">More Coming Soon!</h3>
              <p className="text-white leading-relaxed max-w-2xl mx-auto">
                I'm continuously working on new projects and learning new technologies. 
                Stay tuned for more insights, tutorials, and reflections on my journey 
                in software engineering, AI/ML, and computer science.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}