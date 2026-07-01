import { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { resumeAPI } from '../services/api';
import { Upload, FileText, Trash2, CheckCircle, Award, Briefcase, GraduationCap } from 'lucide-react';

export default function Resume() {
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = async () => {
    try {
      const response = await resumeAPI.getAll();
      setResumes(response.data.data);
      if (response.data.data.length > 0) {
        setSelectedResume(response.data.data[0]);
      }
    } catch (error) {
      console.error('Error loading resumes:', error);
    } finally {
      setLoading(false);
    }
  };

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await resumeAPI.upload(formData);
      setResumes([response.data.data, ...resumes]);
      setSelectedResume(response.data.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 1
  });

  const handleDelete = async (id) => {
    if (!confirm('Delete this resume?')) return;

    try {
      await resumeAPI.delete(id);
      setResumes(resumes.filter(r => r._id !== id));
      if (selectedResume?._id === id) {
        setSelectedResume(resumes[0] || null);
      }
    } catch (error) {
      alert('Delete failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Resume Manager</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${isDragActive ? 'border-blue-600 bg-blue-50' : 'border-gray-300 hover:border-blue-400'}`}>
              <input {...getInputProps()} />
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-700 font-medium mb-2">
                {uploading ? 'Uploading...' : 'Drop resume here'}
              </p>
              <p className="text-sm text-gray-500">PDF or DOCX, max 10MB</p>
            </div>

            <div className="mt-6 space-y-3">
              <h3 className="font-semibold text-gray-900">Your Resumes</h3>
              {resumes.map((resume) => (
                <div
                  key={resume._id}
                  className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition ${selectedResume?._id === resume._id ? 'bg-blue-50 border-2 border-blue-600' : 'bg-white border border-gray-200 hover:border-blue-300'}`}
                  onClick={() => setSelectedResume(resume)}
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="h-8 w-8 text-blue-600" />
                    <div>
                      <p className="font-medium text-sm">{resume.fileName}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(resume.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(resume._id);
                    }}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              ))}
              {resumes.length === 0 && (
                <p className="text-gray-500 text-sm text-center py-4">No resumes uploaded yet</p>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedResume ? (
              <div className="bg-white rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold mb-6">{selectedResume.fileName}</h2>

                <div className="mb-8">
                  <h3 className="flex items-center text-lg font-semibold mb-4">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
                    Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedResume.skills?.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="flex items-center text-lg font-semibold mb-4">
                    <GraduationCap className="h-6 w-6 text-purple-600 mr-2" />
                    Education
                  </h3>
                  <div className="space-y-4">
                    {selectedResume.education?.map((edu, index) => (
                      <div key={index} className="border-l-4 border-purple-600 pl-4">
                        <p className="font-semibold">{edu.degree}</p>
                        <p className="text-gray-600">{edu.institution}</p>
                        <p className="text-sm text-gray-500">{edu.year}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="flex items-center text-lg font-semibold mb-4">
                    <Briefcase className="h-6 w-6 text-orange-600 mr-2" />
                    Experience
                  </h3>
                  <div className="space-y-4">
                    {selectedResume.experience?.map((exp, index) => (
                      <div key={index} className="border-l-4 border-orange-600 pl-4">
                        <p className="font-semibold">{exp.title}</p>
                        <p className="text-gray-600">{exp.company}</p>
                        <p className="text-sm text-gray-500">{exp.duration}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="flex items-center text-lg font-semibold mb-4">
                    <Briefcase className="h-6 w-6 text-green-600 mr-2" />
                    Projects
                  </h3>
                  <div className="space-y-4">
                    {selectedResume.projects?.map((project, index) => (
                      <div key={index} className="border-l-4 border-green-600 pl-4">
                        <p className="font-semibold text-lg">{project.name}</p>
                        <p className="text-gray-700 mt-1">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {project.technologies?.map((tech, i) => (
                            <span key={i} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="flex items-center text-lg font-semibold mb-4">
                    <Award className="h-6 w-6 text-yellow-600 mr-2" />
                    Certifications
                  </h3>
                  <div className="space-y-2">
                    {selectedResume.certifications?.map((cert, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                        <p>{cert.name} - <span className="text-gray-600">{cert.issuer}</span></p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Upload a resume to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
