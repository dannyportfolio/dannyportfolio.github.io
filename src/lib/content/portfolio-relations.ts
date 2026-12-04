import { publishedBlogPosts, type BlogPost } from "@/data/blog";
import { publishedEngineeringArticles, type EngineeringArticle } from "@/data/engineering";
import { projects, type Project } from "@/data/projects";
import {
  BLOG_TO_ENGINEERING_RELATIONS,
  BLOG_TO_PROJECT_RELATIONS,
  ENGINEERING_TO_BLOG_RELATIONS,
  ENGINEERING_TO_PROJECT_RELATIONS,
  PROJECT_TO_BLOG_RELATIONS,
  PROJECT_TO_ENGINEERING_RELATIONS,
  selectRelatedBySlug,
} from "./related-content";

export function getRelatedForProject(project: Project): {
  articles: EngineeringArticle[];
  posts: BlogPost[];
} {
  return {
    articles: selectRelatedBySlug(
      project.slug,
      publishedEngineeringArticles,
      PROJECT_TO_ENGINEERING_RELATIONS,
      project.technologies,
      2,
      (article) => article.topics,
    ),
    posts: selectRelatedBySlug(
      project.slug,
      publishedBlogPosts,
      PROJECT_TO_BLOG_RELATIONS,
      project.technologies,
      2,
      (post) => post.tags,
    ),
  };
}

export function getRelatedForBlogPost(post: BlogPost): {
  projects: Project[];
  articles: EngineeringArticle[];
} {
  return {
    projects: selectRelatedBySlug(
      post.slug,
      projects,
      BLOG_TO_PROJECT_RELATIONS,
      post.tags,
      2,
      (project) => project.technologies,
    ),
    articles: selectRelatedBySlug(
      post.slug,
      publishedEngineeringArticles,
      BLOG_TO_ENGINEERING_RELATIONS,
      post.tags,
      2,
      (article) => article.topics,
    ),
  };
}

export function getRelatedForEngineeringArticle(article: EngineeringArticle): {
  projects: Project[];
  posts: BlogPost[];
} {
  return {
    projects: selectRelatedBySlug(
      article.slug,
      projects,
      ENGINEERING_TO_PROJECT_RELATIONS,
      article.topics,
      2,
      (project) => project.technologies,
    ),
    posts: selectRelatedBySlug(
      article.slug,
      publishedBlogPosts,
      ENGINEERING_TO_BLOG_RELATIONS,
      article.topics,
      2,
      (post) => post.tags,
    ),
  };
}
